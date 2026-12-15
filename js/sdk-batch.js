(() => {
  const size = document.getElementById('reading-count');
  const count = document.getElementById('batch-count');
  const share = document.getElementById('signature-share');
  const wait = document.getElementById('batch-wait');
  const signatureBytes = 64 + 3309; // Ed25519 and ML-DSA-65, stored once per batch.

  function updateBatch() {
    const readings = size.valueAsNumber;
    count.value = readings;
    share.textContent = (signatureBytes / readings).toLocaleString('en-US', {
      maximumFractionDigits: 2
    }) + ' B';
    wait.textContent = (readings - 1) + ' s';
  }

  size.addEventListener('input', updateBatch);
  size.disabled = false;
  updateBatch();
})();
