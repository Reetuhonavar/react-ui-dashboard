import React, { useState, useRef } from "react";

function WhereYouStand() {
    const [score, setScore] = useState(767);
    const barRef = useRef(null);
    const [position, setPosition] = useState(((767 - 300) / (900 - 300)) * 100);
    const totalRange = 900 - 300;

    const ranges = [
        { color: "#ef4444", percent: "15%", label: "300-722" },
        { color: "#f97316", percent: "22%", label: "723-747" },
        { color: "#facc15", percent: "26%", label: "748-764" },
        { color: "#84cc16", percent: "18%", label: "765-777" },
        { color: "#16a34a", percent: "20%", label: "778-900" },
    ];

    const handleDrag = (e) => {
        if (!barRef.current) return;

        const rect = barRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const newPos = Math.min(Math.max((x / rect.width) * 100, 0), 100);
        setPosition(newPos);

        // convert position back to score
        const newScore = Math.round(300 + (newPos / 100) * totalRange);
        setScore(newScore);
    };

    const startDrag = () => {
        window.addEventListener("mousemove", handleDrag);
        window.addEventListener("mouseup", stopDrag);
    };

    const stopDrag = () => {
        window.removeEventListener("mousemove", handleDrag);
        window.removeEventListener("mouseup", stopDrag);
    };

    return (
        <div className="bg-white rounded-xl shadow p-4 xl:p-10 select-none">
            <div className="flex items-center gap-2 mb-4">
                <h2 className="text-[#046899] font-bold text-sm uppercase">
                    Where You Stand
                </h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <mask id="mask0_8_908" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                        <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_8_908)">
                        <path d="M11.25 16.75H12.75V11H11.25V16.75ZM12 9.28845C12.2289 9.28845 12.4207 9.21105 12.5755 9.05625C12.7303 8.90145 12.8077 8.70963 12.8077 8.48078C12.8077 8.25194 12.7303 8.06012 12.5755 7.9053C12.4207 7.7505 12.2289 7.6731 12 7.6731C11.7712 7.6731 11.5793 7.7505 11.4245 7.9053C11.2697 8.06012 11.1923 8.25194 11.1923 8.48078C11.1923 8.70963 11.2697 8.90145 11.4245 9.05625C11.5793 9.21105 11.7712 9.28845 12 9.28845ZM12.0017 21.5C10.6877 21.5 9.45271 21.2506 8.29658 20.752C7.14043 20.2533 6.13475 19.5765 5.27953 18.7217C4.4243 17.8669 3.74724 16.8616 3.24836 15.706C2.74947 14.5504 2.50003 13.3156 2.50003 12.0017C2.50003 10.6877 2.74936 9.45268 3.24803 8.29655C3.7467 7.1404 4.42345 6.13472 5.27828 5.2795C6.13313 4.42427 7.13837 3.74721 8.29401 3.24833C9.44962 2.74944 10.6844 2.5 11.9983 2.5C13.3123 2.5 14.5473 2.74933 15.7034 3.248C16.8596 3.74667 17.8653 4.42342 18.7205 5.27825C19.5757 6.1331 20.2528 7.13834 20.7517 8.29398C21.2505 9.44959 21.5 10.6844 21.5 11.9983C21.5 13.3122 21.2506 14.5473 20.752 15.7034C20.2533 16.8596 19.5766 17.8652 18.7217 18.7205C17.8669 19.5757 16.8616 20.2527 15.706 20.7516C14.5504 21.2505 13.3156 21.5 12.0017 21.5ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76664 19.225 7.87498 17.675 6.32498C16.125 4.77498 14.2333 3.99997 12 3.99997C9.76667 3.99997 7.87501 4.77498 6.32501 6.32498C4.77501 7.87498 4.00001 9.76664 4.00001 12C4.00001 14.2333 4.77501 16.125 6.32501 17.675C7.87501 19.225 9.76667 20 12 20Z" fill="#004364" />
                    </g>
                </svg>

            </div>

            <div className="bg-[#F7F9FA] p-2 xl:p-8">
                <div className="bg-white p-2 xl:p-8">
                    <div ref={barRef} className="relative flex overflow-hidden rounded-lg mb-6 cursor-pointer">
                        {ranges.map((r, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-left text-white text-xs font-semibold px-5 py-4"
                                style={{ width: r.percent, backgroundColor: r.color }}
                            >
                                {r.percent}
                            </div>
                        ))}

                        {/* Draggable Marker */}
                        <div
                            className="absolute top-full -mt-2 cursor-grab active:cursor-grabbing"
                            style={{ left: `${position}%`, transform: "translateX(-50%)" }}
                            onMouseDown={startDrag}
                        >
                            <div className="w-0 h-0 border-l-4 border-r-4 border-t-8 border-t-blue-500 border-transparent"></div>
                        </div>
                    </div>

                    <div className="text-center mb-4">
                        <p className="text-sm text-gray-500 font-medium">Your NB Score</p>
                        <p className="text-4xl font-bold text-gray-800">{score}</p>
                    </div>
                    <hr className="border-b-0.5 text-[#D9D9D9]" />
                </div>


                <div className="border-t border-gray-200 pt-2">
                    <div className="flex justify-center gap-6 text-xs font-medium flex-wrap">
                        {ranges.map((r, i) => (
                            <div key={i} className="flex items-center gap-1">
                                <span
                                    className="w-3 h-3 rounded-sm"
                                    style={{ backgroundColor: r.color }}
                                ></span>
                                {r.label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-gray-600 mt-4">
                    Your NB Score lies in the top 70% in All Of India. <br />
                    Based on the NB Data
                </p>
            </div>

        </div>
    );
}

export default WhereYouStand;
