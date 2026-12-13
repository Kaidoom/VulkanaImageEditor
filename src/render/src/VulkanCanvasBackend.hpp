#pragma once

#include <vulkan/vulkan.h>

#include "imageeditor/render/CanvasScene.hpp"
#include "imageeditor/render/RendererStats.hpp"
#include "imageeditor/render/GraphicsDeviceSelection.hpp"
#include "imageeditor/render/VulkanCanvasRenderer.hpp"

#include <array>
#include <cstdint>
#include <optional>
#include <vector>

namespace imageeditor::render {

class CanvasWindow;

// Owns Vulkan device and window-system integration resources while relying on
// QVulkanInstance/QPA for the native surface. This keeps platform-specific
// Wayland (and best-effort XCB) details out of application code.
class VulkanCanvasBackend final {
public:
    explicit VulkanCanvasBackend(CanvasWindow& window,bool presentationProbe=false);
    ~VulkanCanvasBackend();

    VulkanCanvasBackend(const VulkanCanvasBackend&) = delete;
    VulkanCanvasBackend& operator=(const VulkanCanvasBackend&) = delete;

    void invalidateSwapchain() noexcept;
    void surfaceAboutToBeDestroyed();
    void shutdown();

    // Returns true when a follow-up update should be requested, for example
    // after an out-of-date or suboptimal swapchain result.
    [[nodiscard]] bool render(const CanvasScene& scene);
    bool pollInitialization(){return renderer_.pollInitialization();}
    const std::vector<GraphicsDeviceInfo>& graphicsDevices() const { return graphicsDevices_; }
    [[nodiscard]] std::optional<GpuMemoryBudget> gpuMemoryBudget() const;
    [[nodiscard]] RendererStats stats() const
    {
        auto result = renderer_.stats();
        result.deviceId=selectedDeviceId_;
        if(presentationProbe_)result.deviceName=selectedDeviceName_;
        result.preferredDeviceUnavailable=preferredDeviceUnavailable_;
        result.pendingTextureReleases=renderer_.pendingTextureReleases();
        result.presentQueuedFrames = presentQueuedFrames_;
        result.uploadedBytesAtPresent = uploadedBytesAtPresent_;
        result.lastUploadPresentQueuedSteadyNanoseconds = lastUploadPresentQueuedSteadyNanoseconds_;
        return result;
    }

private:
    static constexpr std::uint32_t kFrameSlotCount = 2;

    struct FrameSlot {
        VkCommandPool commandPool {VK_NULL_HANDLE};
        VkCommandBuffer commandBuffer {VK_NULL_HANDLE};
        VkSemaphore imageAvailable {VK_NULL_HANDLE};
        VkFence submitted {VK_NULL_HANDLE};
    };

    struct SwapchainImage {
        VkImage image {VK_NULL_HANDLE};
        VkImageView view {VK_NULL_HANDLE};
        VkFramebuffer framebuffer {VK_NULL_HANDLE};
        // Presentation waits are not covered by a frame submission fence.
        // Index this semaphore by acquired swapchain image, not frame slot.
        VkSemaphore renderFinished {VK_NULL_HANDLE};
    };

    struct DeviceCandidate {
        VkPhysicalDevice physicalDevice {VK_NULL_HANDLE};
        VkPhysicalDeviceProperties properties {};
        std::uint32_t graphicsQueueFamily {0};
        std::uint32_t presentQueueFamily {0};
        int score {-1};
        bool supportsMemoryBudget {};
    };

    static void checkVk(VkResult result, const char* operation);
    [[nodiscard]] bool ensureDevice();
    [[nodiscard]] bool ensureSwapchain();
    [[nodiscard]] DeviceCandidate choosePhysicalDevice();
    bool createDevice(const DeviceCandidate& candidate);
    void createFrameResources();
    void createSwapchain();
    void createRenderPass();
    void createSwapchainImages();
    void releaseSwapchain();
    void releaseDevice();
    [[nodiscard]] VkSurfaceFormatKHR chooseSurfaceFormat() const;
    [[nodiscard]] VkExtent2D chooseSurfaceExtent(const VkSurfaceCapabilitiesKHR& capabilities) const;
    [[nodiscard]] VkCompositeAlphaFlagBitsKHR chooseCompositeAlpha(
        const VkSurfaceCapabilitiesKHR& capabilities) const;
    [[nodiscard]] std::vector<VkExtensionProperties> deviceExtensions(VkPhysicalDevice device) const;
    [[nodiscard]] bool hasUsableSwapchain(VkPhysicalDevice device) const;

    CanvasWindow& window_;
    const bool presentationProbe_;
    std::vector<GraphicsDeviceInfo> graphicsDevices_;
    std::string selectedDeviceId_,selectedDeviceName_;
    bool preferredDeviceUnavailable_{}, fallbackReported_{};
    bool supportsMemoryBudget_ {};
    std::uint64_t lastCacheClearGeneration_{}, lastTextureBudget_{512ULL*1024*1024};
    unsigned cacheDrainFrames_{};
    std::vector<VkPhysicalDevice> rejectedDevices_;
    bool firstSwapchainForDevice_{true}, retryDevice_{};
    VulkanCanvasRenderer renderer_;
    VkSurfaceKHR surface_ {VK_NULL_HANDLE}; // Borrowed from the Qt platform window.
    VkPhysicalDevice physicalDevice_ {VK_NULL_HANDLE};
    VkDevice device_ {VK_NULL_HANDLE};
    VkQueue graphicsQueue_ {VK_NULL_HANDLE};
    VkQueue presentQueue_ {VK_NULL_HANDLE};
    std::uint32_t graphicsQueueFamily_ {0};
    std::uint32_t presentQueueFamily_ {0};
    std::array<FrameSlot, kFrameSlotCount> frames_ {};
    std::uint32_t currentFrame_ {0};
    VkSwapchainKHR swapchain_ {VK_NULL_HANDLE};
    VkRenderPass renderPass_ {VK_NULL_HANDLE};
    VkFormat colorFormat_ {VK_FORMAT_UNDEFINED};
    VkColorSpaceKHR colorSpace_ {VK_COLOR_SPACE_SRGB_NONLINEAR_KHR};
    VkExtent2D swapchainExtent_ {};
    std::vector<SwapchainImage> swapchainImages_;
    std::vector<VkFence> imageFences_;
    bool swapchainDirty_ {true};
    std::uint64_t presentQueuedFrames_ {0}, uploadedBytesAtPresent_ {0};
    std::uint64_t graphicsStartupAttempt_{};
    bool startupConfirmationScheduled_{};
    std::uint64_t lastUploadPresentQueuedSteadyNanoseconds_ {0};
    bool profilePresentation_ {false};
};

} // namespace imageeditor::render
