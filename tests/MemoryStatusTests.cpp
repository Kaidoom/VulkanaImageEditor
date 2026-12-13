#include "imageeditor/platform/AvailableMemory.hpp"
#include "imageeditor/render/CanvasWindow.hpp"
#include "imageeditor/ui/MainWindow.hpp"
#include "imageeditor/ui/MemoryStatusLabel.hpp"
#include "imageeditor/core/ScalarRasterSurface.hpp"
#include <QApplication>
#include <QHBoxLayout>
#include <QStatusBar>
#include <QTest>
#include <iostream>

namespace u = imageeditor::ui;
int failures{};
#define CHECK(x) do { if (!(x)) { ++failures; std::cerr << __LINE__ << ": " #x "\n"; } } while (false)
struct PaintCounter : QObject {
    int paints{};
    bool eventFilter(QObject*, QEvent* event) override {
        if (event->type() == QEvent::Paint) ++paints;
        return false;
    }
};
int main(int argc, char** argv) {
    QApplication app(argc, argv);
#ifdef Q_OS_LINUX
    const auto resident = imageeditor::platform::processResidentMemoryBytes();
    CHECK(resident && *resident > 0);
#endif
    constexpr std::uint64_t MiB = 1024ULL * 1024;
    int samples = 0;
    u::MemoryStatusSnapshot value{512 * MiB, 3072 * MiB, 64 * MiB,
        imageeditor::render::GpuMemoryBudget{768 * MiB, 2048 * MiB}};
    QWidget host;
    auto* layout = new QHBoxLayout(&host);
    auto* memory = new u::MemoryStatusLabel([&] { ++samples; return value; }, &host);
    layout->addWidget(memory);
    CHECK(samples == 0);
    host.resize(500, 45);
    host.show();
    QTest::qWait(30);
    CHECK(samples == 1);
    CHECK(memory->text() == "RAM 512.0 MiB · VRAM 768.0 MiB / 2.0 GiB");
    CHECK(memory->toolTip().contains("1.3 GiB remaining"));
    CHECK(memory->toolTip().contains("GPU texture cache: 3.0 GiB"));
    CHECK(memory->toolTip().contains("not total VRAM"));
    CHECK(memory->toolTip().contains("64.0 MiB"));
    CHECK(memory->focusPolicy() == Qt::NoFocus);
    const auto hint = memory->sizeHint();
    value.residentBytes = 1536 * MiB;
    value.gpu->budgetBytes = 512 * MiB; // The driver can lower the budget below current usage.
    QTest::qWait(1200);
    CHECK(samples >= 2 && samples <= 3);
    CHECK(memory->text() == "RAM 1.5 GiB · VRAM 768.0 MiB / 512.0 MiB");
    CHECK(memory->toolTip().contains("0.0 MiB remaining"));
    CHECK(memory->sizeHint() == hint);
    PaintCounter counter;
    memory->installEventFilter(&counter);
    QTest::qWait(1200);
    CHECK(counter.paints == 0); // Unchanged samples do not repaint.
    memory->removeEventFilter(&counter);
    host.hide();
    const auto hiddenSamples = samples;
    QTest::qWait(1200);
    CHECK(samples == hiddenSamples);
    value.residentBytes.reset();
    value.gpu.reset();
    host.show();
    QCoreApplication::processEvents();
    CHECK(memory->text() == "RAM unavailable · VRAM unavailable");
    CHECK(memory->toolTip().contains("GPU texture cache: 3.0 GiB"));
    CHECK(!memory->toolTip().contains("remaining"));
    host.resize(130, 45);
    QCoreApplication::processEvents();
    CHECK(memory->width() < hint.width()); // Narrow bars can elide, not grow the window.
    host.hide();

    u::MainWindow window(nullptr, false);
    window.setUnsavedPromptEnabled(false);
    window.resize(1300, 850);
    window.show();
    QCoreApplication::processEvents();
    auto* status = window.findChild<QLabel*>("MemoryStatus");
    CHECK(status && status->isVisible());
    CHECK(status && status->text().startsWith("RAM "));
    auto* zoom = window.findChild<QLabel*>("ZoomStatus");
    imageeditor::render::CanvasWindow* canvas = nullptr;
    for (auto* w : QGuiApplication::allWindows())
        if (auto* found = dynamic_cast<imageeditor::render::CanvasWindow*>(w)) canvas = found;
    CHECK(zoom && canvas);
    if (status && zoom && canvas) {
        const auto memoryRect = status->geometry();
        const auto zoomRect = zoom->geometry();
        for (const int percent : {99, 100, 999, 1000, 6400, 1, 75}) {
            canvas->setZoomAt(percent / 100.0, {});
            QCoreApplication::processEvents();
            CHECK(zoom->text() == QString::number(percent) + '%');
            CHECK(zoom->contentsRect().width() >= zoom->fontMetrics().horizontalAdvance(zoom->text()));
            CHECK(zoom->geometry() == zoomRect && status->geometry() == memoryRect);
        }
    }
    const auto* document = window.editorSession().document();
    const auto revision = document ? document->revision() : 0;
    const auto undo = window.editorSession().history().undoDepth();
    window.statusBar()->showMessage("Status message must not hide memory", 3000);
    QTest::qWait(1200);
    CHECK(status && status->isVisible());
    CHECK(!document || document->revision() == revision);
    CHECK(window.editorSession().history().undoDepth() == undo);
    auto* editable = const_cast<imageeditor::core::Document*>(document);
    if (editable) {
        namespace c = imageeditor::core;
        const auto before = window.documentMemory().sourceBytes;
        auto uniform = std::make_shared<c::ScalarRasterSurface>(c::Extent2u {1024,1024}, 0);
        CHECK(editable->insertLayer(editable->layers().size(), c::Layer::raster("Uniform channel", uniform)));
        const auto withUniform = window.documentMemory().sourceBytes;
        CHECK(withUniform > before && withUniform - before < 65536);
        std::vector<std::byte> pixels(256 * 256);
        for (std::size_t i = 0; i < pixels.size(); ++i) pixels[i] = std::byte(i % 256);
        auto scalar = std::make_shared<c::ScalarRasterSurface>(c::Extent2u {256,256}, pixels, 256);
        CHECK(editable->insertLayer(editable->layers().size(), c::Layer::raster("Numeric pixels", scalar)));
        const auto withPixels = window.documentMemory().sourceBytes;
        CHECK(withPixels - withUniform >= pixels.size());
        CHECK(withPixels - withUniform < pixels.size() + 8192);
        CHECK(editable->insertLayer(editable->layers().size(), c::Layer::raster("Shared pixels", scalar->clone())));
        const auto withClone = window.documentMemory().sourceBytes;
        CHECK(withClone > withPixels && withClone - withPixels < 4096);
    }
    std::cout << "Memory status failures: " << failures << '\n';
    return failures ? 1 : 0;
}
