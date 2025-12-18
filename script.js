const canvas = document.getElementById("bg-canvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];

  // CẤU HÌNH MỚI: Tông xanh Steam thay vì Tím
  const config = {
    particleCount: 60,
    connectionDistance: 150,
    particleSpeed: 0.2, // Chậm lại cho đỡ rối mắt
    // Màu xanh đặc trưng Steam (#66c0f4)
    color: "rgba(102, 192, 244, 0.4)",
    lineColor: "rgba(102, 192, 244, 0.1)",
  };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * config.particleSpeed;
      this.vy = (Math.random() - 0.5) * config.particleSpeed;
      this.radius = Math.random() * 2; // Hạt nhỏ lại chút cho tinh tế
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = config.color;
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = [];
    for (let i = 0; i < config.particleCount; i++) {
      particles.push(new Particle());
    }
    animate();
  }

  function animate() {
    // Xóa nền nhưng giữ lại màu đen mờ của body
    ctx.clearRect(0, 0, width, height);
    const canvas = document.getElementById("bg-canvas");

    if (canvas) {
      const ctx = canvas.getContext("2d");
      let width, height;
      let particles = [];

      const config = {
        particleCount: 50, // Giảm số lượng để đỡ rối
        connectionDistance: 180,
        particleSpeed: 0.15,
        // Đổi màu thành Cyan sáng (Light Blue) thay vì xanh đậm
        color: "rgba(102, 255, 255, 0.6)",
        lineColor: "rgba(102, 255, 255, 0.15)",
      };

      function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }

      class Particle {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.vx = (Math.random() - 0.5) * config.particleSpeed;
          this.vy = (Math.random() - 0.5) * config.particleSpeed;
          this.radius = Math.random() * 2.5 + 0.5; // Hạt to nhỏ ngẫu nhiên
        }

        update() {
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0 || this.x > width) this.vx = -this.vx;
          if (this.y < 0 || this.y > height) this.vy = -this.vy;
        }

        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = config.color;
          ctx.shadowBlur = 10; // Hiệu ứng phát sáng cho hạt
          ctx.shadowColor = config.color;
          ctx.fill();
          ctx.shadowBlur = 0; // Reset shadow để không ảnh hưởng dây
        }
      }

      function init() {
        resize();
        particles = [];
        for (let i = 0; i < config.particleCount; i++) {
          particles.push(new Particle());
        }
        animate();
      }

      function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < config.connectionDistance) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = config.lineColor;
              ctx.lineWidth = 1 - distance / config.connectionDistance;
              ctx.stroke();
            }
          }
        }
        particles.forEach((p) => {
          p.update();
          p.draw();
        });
        requestAnimationFrame(animate);
      }

      window.addEventListener("resize", () => {
        resize();
        init();
      });
      init();
    }
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < config.connectionDistance) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = config.lineColor;
          ctx.lineWidth = 1 - distance / config.connectionDistance;
          ctx.stroke();
        }
      }
    }

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", () => {
    resize();
    init();
  });

  init();
}
