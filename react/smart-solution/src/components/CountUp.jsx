// ============================================================
// 역할: 숫자가 0 에서 목표 숫자까지 올라가는 효과 (화면에 보일 때 한 번만 실행)
// props
//   - end      : 목표 숫자 (예: 120)
//   - suffix   : 숫자 뒤에 붙는 글자 (예: '+', '%', '년+')
//   - duration : 올라가는 데 걸리는 시간(ms)
// ============================================================
import { useEffect, useRef, useState } from 'react';

function CountUp({ end, suffix = '', duration = 1400 }) {
  const ref = useRef(null);       // 이 숫자가 화면에 들어왔는지 감시할 요소
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    let frame;

    // IntersectionObserver : 요소가 화면에 보이는지 알려 주는 브라우저 기능
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); // 한 번만 실행

        const startTime = performance.now();
        function tick(now) {
          const progress = Math.min((now - startTime) / duration, 1); // 0 ~ 1
          setValue(Math.round(end * progress));
          if (progress < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export default CountUp;
