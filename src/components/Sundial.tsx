"use client";

import { useEffect, useState } from "react";

const CX = 680;
const CY = 70;
const OUTER = 610;
const INNER = 520;

const HOURS = Array.from({ length: 13 }, (_, index) => index + 6);
const MINOR = Array.from({ length: 12 * 6 + 1 }, (_, index) => 6 + index / 6);
const STARS = [
  [395, 430], [470, 478], [545, 440], [560, 535], [618, 480], [745, 545],
  [775, 452], [850, 500], [915, 445], [985, 425],
];

/** Six in the morning is on the left, noon at the bottom, six in the evening on the right. */
function point(hour: number, radius: number): [number, number] {
  const angle = Math.PI - ((hour - 6) * Math.PI) / 12;
  return [
    Math.round((CX + radius * Math.cos(angle)) * 10) / 10,
    Math.round((CY + radius * Math.sin(angle)) * 10) / 10,
  ];
}

function band(from: number, to: number): string {
  const [ax, ay] = point(from, OUTER);
  const [bx, by] = point(to, OUTER);
  const [cx, cy] = point(to, INNER);
  const [dx, dy] = point(from, INNER);
  return `M${ax} ${ay}A${OUTER} ${OUTER} 0 0 0 ${bx} ${by}L${cx} ${cy}A${INNER} ${INNER} 0 0 1 ${dx} ${dy}Z`;
}

function jaipurTime(): { hour: number; label: string } {
  const label = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
  const [hours, minutes] = label.split(":").map(Number);
  return { hour: hours + minutes / 60, label };
}

export default function Sundial() {
  const [now, setNow] = useState<ReturnType<typeof jaipurTime> | null>(null);

  useEffect(() => {
    const update = () => setNow(jaipurTime());
    update();
    const timer = window.setInterval(update, 20_000);
    return () => window.clearInterval(timer);
  }, []);

  const isDay = now !== null && now.hour >= 6 && now.hour <= 18;
  const isNight = now !== null && !isDay;
  const hand = now && isDay ? [point(now.hour, INNER - 26), point(now.hour, OUTER + 18)] : null;

  return (
    <>
      <svg className="dial" viewBox="0 0 1360 730" aria-hidden="true">
        {isNight &&
          STARS.map(([x, y], index) => (
            <circle key={x} cx={x} cy={y} r={index % 3 === 0 ? 3.5 : 2} className="dial__star" />
          ))}
        <path d={band(6, 18)} className="dial__band" />
        {now && isDay && (
          <path
            d={band(Math.min(now.hour, 12), Math.max(now.hour, 12))}
            className="dial__shadow"
          />
        )}
        <g className="dial__ticks">
          {MINOR.map((hour, index) => {
            const [x1, y1] = point(hour, OUTER);
            const [x2, y2] = point(hour, OUTER - (index % 6 === 0 ? 90 : index % 3 === 0 ? 34 : 18));
            return <path key={hour} d={`M${x1} ${y1}L${x2} ${y2}`} />;
          })}
        </g>
        <g className="dial__hours">
          {HOURS.map((hour) => {
            const [x, y] = point(hour, OUTER + 28);
            return (
              <text key={hour} x={x} y={y + 8} textAnchor="middle">
                {hour}
              </text>
            );
          })}
        </g>

        {/* the gnomon: a stair wall with a small kiosk on top */}
        <path d="M664 116H696L716 592H644Z" className="dial__wall" />
        <g className="dial__steps">
          {Array.from({ length: 22 }, (_, index) => {
            const y = 138 + index * 20.6;
            const half = 9 + index * 0.85;
            return <path key={y} d={`M${(CX - half).toFixed(1)} ${y.toFixed(1)}H${(CX + half).toFixed(1)}`} />;
          })}
        </g>
        <path d="M652 116H708V106H652ZM658 106V72H664V106ZM677 106V72H683V106ZM696 106V72H702V106ZM650 72H710C704 42 692 34 680 20 668 34 656 42 650 72Z" className="dial__wall" />

        {hand && <path d={`M${hand[0].join(" ")}L${hand[1].join(" ")}`} className="dial__hand" />}
      </svg>
      <p className="now">
        <span className="now__time">{now ? now.label : "--:--"}</span>
        <span>
          {isNight
            ? "in Jaipur. The sun is down, so the dial is resting."
            : "in Jaipur, where the shadow falls now."}
        </span>
      </p>
    </>
  );
}
