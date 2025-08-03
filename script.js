
    const progressBar = document.getElementById("progressBar");

    function throttle(func, delay) {
      let last = 0;
      return function (...args) {
        const now = Date.now();
        if (now - last >= delay) {
          last = now;
          func.apply(this, args);
        }
      };
    }

    function updateProgress() {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = (scrollTop / scrollHeight) * 100;
      progressBar.style.width = percent + "%";
    }

    window.addEventListener("scroll", throttle(updateProgress, 100));
  