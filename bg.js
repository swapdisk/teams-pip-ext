chrome.action.onClicked.addListener((tab) => {
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    world: "MAIN",
    func: async () => {
      if (!('documentPictureInPicture' in window)) return alert('Document PiP not supported');
      if (documentPictureInPicture.window) {
        documentPictureInPicture.window.close();
        return;
      }
      const q = (r = document) => {
        let v = [...r.querySelectorAll('video')];
        for (const e of r.querySelectorAll('*')) if (e.shadowRoot) v.push(...q(e.shadowRoot));
        return v;
      };
      const vids = q()
        .filter(v => v.readyState >= 2 && v.videoWidth > 0)
        .sort((a, b) => (b.videoWidth * b.videoHeight) - (a.videoWidth * a.videoHeight));
      const target = vids[0];
      if (!target) return alert('No active screen share video found');

      const ph = document.createElement('div');
      target.parentNode.insertBefore(ph, target);
      const origStyle = target.getAttribute('style') || '';
      const pip = await documentPictureInPicture.requestWindow({ width: 1280, height: 720 });

      pip.document.body.style.cssText = 'margin:0;background:#000;overflow:hidden;display:flex;align-items:center;justify-content:center;';
      target.style.cssText = 'width:100vw;height:100vh;object-fit:contain;';
      pip.document.body.appendChild(target);

      pip.addEventListener('pagehide', () => {
        target.setAttribute('style', origStyle);
        if (ph.parentNode) {
          ph.parentNode.insertBefore(target, ph);
          ph.remove();
        }
      });
    }
  });
});
