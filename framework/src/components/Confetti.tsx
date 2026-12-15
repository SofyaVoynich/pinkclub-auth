import { useState } from "react";
const colors = ["#edb8d0", "#bcd4ef", "#d8c4eb", "#f9dce9", "#fff2d7"];
export default function Confetti() {
    const [pieces] = useState(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return [];
        }

        return Array.from({ length: 60 }, (_, index) => ({
            id: index,
            left: Math.random() * 100 + "%",
            backgroundColor: colors[Math.floor(Math.random() * colors.length)] ?? "#edb8d0",
            animationDelay: Math.random() * 0.8 + "s",
            animationDuration: 2 + Math.random() * 2 + "s"
        }));
    });
    return (
        <div id="confetti" aria-hidden="true">
            {pieces.map((piece) => (
                <div
                    key={piece.id}
                    className="confetti-piece"
                    style={{
                        left: piece.left,
                        backgroundColor: piece.backgroundColor,
                        animationDelay: piece.animationDelay,
                        animationDuration: piece.animationDuration
                    }}
                />
            ))}
        </div>
    );
}
