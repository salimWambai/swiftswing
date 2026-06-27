import { useEffect, useRef } from "react";

export default function TennisBallCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create balls with varied sizes and speeds
    const balls = Array.from({ length: 7 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * (2.5 + Math.random() * 2),
      vy: (Math.random() - 0.5) * (2.5 + Math.random() * 2),
      r: 14 + Math.random() * 18,
      trail: [],
      opacity: 0.45 + Math.random() * 0.4,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.08,
    }));

    function drawBall(x, y, r, opacity, rotation) {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(x, y);
      ctx.rotate(rotation);

      // Ball body with radial gradient
      const grad = ctx.createRadialGradient(-r * 0.28, -r * 0.28, r * 0.05, 0, 0, r);
      grad.addColorStop(0, "#f0ff70");
      grad.addColorStop(0.55, "#c8f135");
      grad.addColorStop(1, "#8db520");
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Seam curves (characteristic tennis ball lines)
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = r * 0.095;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, 0.5, Math.PI - 0.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.68, Math.PI + 0.5, 2 * Math.PI - 0.5);
      ctx.stroke();

      // Subtle highlight
      ctx.beginPath();
      ctx.arc(-r * 0.22, -r * 0.22, r * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fill();

      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      balls.forEach((ball) => {
        // Record trail
        ball.trail.push({ x: ball.x, y: ball.y, r: ball.r });
        if (ball.trail.length > 12) ball.trail.shift();

        // Draw trail
        ball.trail.forEach((pt, i) => {
          const progress = i / ball.trail.length;
          ctx.save();
          ctx.globalAlpha = progress * 0.14 * ball.opacity;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * progress, 0, Math.PI * 2);
          ctx.fillStyle = "#c8f135";
          ctx.fill();
          ctx.restore();
        });

        // Draw ball
        drawBall(ball.x, ball.y, ball.r, ball.opacity, ball.rotation);

        // Update position
        ball.x += ball.vx;
        ball.y += ball.vy;
        ball.rotation += ball.spin;

        // Bounce off walls
        if (ball.x - ball.r < 0) { ball.vx = Math.abs(ball.vx); ball.x = ball.r; }
        if (ball.x + ball.r > canvas.width) { ball.vx = -Math.abs(ball.vx); ball.x = canvas.width - ball.r; }
        if (ball.y - ball.r < 0) { ball.vy = Math.abs(ball.vy); ball.y = ball.r; }
        if (ball.y + ball.r > canvas.height) { ball.vy = -Math.abs(ball.vy); ball.y = canvas.height - ball.r; }
      });

      animId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute", inset: 0,
        width: "100%", height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
