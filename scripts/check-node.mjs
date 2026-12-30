const supportsDetachedBuffers = Object.prototype.hasOwnProperty.call(
  ArrayBuffer.prototype,
  "detached",
);

if (!process.features.require_module || !supportsDetachedBuffers) {
  console.error(
    `Flukebook requires Node.js 22.12 or newer. You're using ${process.version}. Run nvm use in the project directory.`,
  );
  process.exitCode = 1;
}
