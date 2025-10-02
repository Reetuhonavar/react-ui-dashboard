import React from 'react'
import { useState } from 'react';
import ReactECharts from "echarts-for-react";
import PieChart from "./PieChart";
import LineChart from './LineChart';
import WhereYouStand from './WhereYouStand';

function Gauge() {
    const [score, setScore] = useState(767);

    const handleRefresh = () => {
        const newScore = Math.floor(Math.random() * (900 - 300 + 1)) + 300;
        setScore(newScore);
    };

    const option = {
        series: [
            {
                type: "gauge",
                startAngle: 180,
                endAngle: 0,
                min: 300,
                max: 900,
                axisLine: {
                    lineStyle: {
                        width: 20,
                        color: [
                            [0.5, "#f44336"],   // Red
                            [0.625, "#ff9800"],   // Orange
                            [0.75, "#FCD800"],   // Yellow
                            [0.875, "#A9D161"],   // Green
                            [1, "#009900"],     // Blue
                        ],
                    },
                },
                pointer: {
                    width: 6,
                    length: "70%",
                    itemStyle: {
                        color: "#000",
                    },
                },
                axisLabel: { show: false },
                axisTick: { show: false },
                splitLine: { show: false },
                detail: { show: false },
                data: [{ value: score }],
            },
        ],
    };
    return (
        <div>
            <div className="block lg:grid lg:grid-cols-[1fr_2fr] gap-8 p-2 lg:p-10">
                <div className="flex flex-col items-center bg-white shadow-md p-6 rounded-xl w-full max-w-sm">
                    <h2 className="text-lg font-semibold mb-2">Hello, Rahul L.</h2>
                    <div className="relative w-full">
                        <div className="w-full h-[200px]">
                            <ReactECharts
                                key={score}
                                option={option}
                                style={{ height: '300px', width: '100%' }}
                            />
                        </div>
                        <div className="flex justify-between text-gray-400 text-sm px-6 mt-[-20px]">
                            <span>300</span>
                            <span>900</span>
                        </div>
                    </div>

                    <h3 className="text-3xl font-bold text-gray-800 mt-2">{score}</h3>
                    <p className="text-gray-600 text-sm mt-1">
                        is your <span className="font-semibold">NB Score</span> as of 19th Apr ‘22
                    </p>

                    <div className="flex justify-between items-center w-full mt-4">
                        <a href="#" className="text-blue-600 underline text-sm font-medium">
                            Score Analysis
                        </a>
                        <button
                            onClick={handleRefresh}
                            className="bg-yellow-400 text-black font-semibold py-2 px-4 rounded-full"
                        >
                            Refresh Now
                        </button>
                    </div>
                </div>
                <div>
                    <div className="flex items-center bg-white p-4 md:p-6 gap-4 mt-5 xl:mt-0 mb-5">
                        <div className="">
                            <p className="text-[#046899] font-[700] text-[18px] text-left mb-4">NB Report</p>
                            <p className="mb-3">Get your personalized NB Report to plan your financial future.</p>
                            <a className="flex gap-1 mb-2">
                                <svg className="mt-0.5" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <mask id="mask0_8_1078" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                                        <rect width="24" height="24" fill="#D9D9D9" />
                                    </mask>
                                    <g mask="url(#mask0_8_1078)">
                                        <path d="M12.0023 15.5769C13.1354 15.5769 14.0977 15.1803 14.8894 14.3872C15.6811 13.594 16.0769 12.6308 16.0769 11.4977C16.0769 10.3646 15.6803 9.40227 14.8872 8.61061C14.094 7.81894 13.1308 7.42311 11.9977 7.42311C10.8647 7.42311 9.90228 7.81969 9.11061 8.61286C8.31895 9.40604 7.92311 10.3692 7.92311 11.5023C7.92311 12.6354 8.3197 13.5977 9.11286 14.3894C9.90605 15.1811 10.8692 15.5769 12.0023 15.5769ZM12 14.2C11.25 14.2 10.6125 13.9375 10.0875 13.4125C9.56251 12.8875 9.30001 12.25 9.30001 11.5C9.30001 10.75 9.56251 10.1125 10.0875 9.58751C10.6125 9.06251 11.25 8.80001 12 8.80001C12.75 8.80001 13.3875 9.06251 13.9125 9.58751C14.4375 10.1125 14.7 10.75 14.7 11.5C14.7 12.25 14.4375 12.8875 13.9125 13.4125C13.3875 13.9375 12.75 14.2 12 14.2ZM12.0014 18.5C9.70177 18.5 7.60645 17.8657 5.71541 16.5971C3.8244 15.3285 2.4321 13.6295 1.53851 11.5C2.4321 9.37052 3.82395 7.67149 5.71406 6.40291C7.60416 5.13432 9.69902 4.50003 11.9986 4.50003C14.2983 4.50003 16.3936 5.13432 18.2846 6.40291C20.1756 7.67149 21.5679 9.37052 22.4615 11.5C21.5679 13.6295 20.1761 15.3285 18.286 16.5971C16.3959 17.8657 14.301 18.5 12.0014 18.5ZM12 17C13.8833 17 15.6125 16.5042 17.1875 15.5125C18.7625 14.5208 19.9667 13.1833 20.8 11.5C19.9667 9.81667 18.7625 8.47917 17.1875 7.48751C15.6125 6.49584 13.8833 6.00001 12 6.00001C10.1167 6.00001 8.38751 6.49584 6.81251 7.48751C5.23751 8.47917 4.03335 9.81667 3.20001 11.5C4.03335 13.1833 5.23751 14.5208 6.81251 15.5125C8.38751 16.5042 10.1167 17 12 17Z" fill="#262626" />
                                    </g>
                                </svg>
                                <span className="text-[#066A9B] underline">View Your NB Report</span>
                                <svg className="mt-0.5 text-[#066A9B] font-bold" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <mask id="mask0_1388_35" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                                        <rect width="24" height="24" fill="#D9D9D9" />
                                    </mask>
                                    <g mask="url(#mask0_1388_35)">
                                        <path d="M9.40002 17.6538L8.34619 16.6L12.9462 12L8.34619 7.4L9.40002 6.34618L15.0538 12L9.40002 17.6538Z" fill="#066A9B" />
                                    </g>
                                </svg>

                            </a>
                            <a className="flex gap-1 mb-2">
                                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <mask id="mask0_8_1075" maskUnits="userSpaceOnUse" x="0" y="0" width="30" height="30">
                                        <rect width="24" height="24" fill="#D9D9D9" />
                                    </mask>
                                    <g mask="url(#mask0_8_1075)">
                                        <path d="M18 20.6442L21.6442 17L20.6 15.9558L18.75 17.8058V13.275H17.25V17.8058L15.4 15.9558L14.3558 17L18 20.6442ZM14.25 23.75V22.25H21.75V23.75H14.25ZM6.05768 19.75C5.56537 19.75 5.14102 19.5718 4.7846 19.2154C4.4282 18.859 4.25 18.4346 4.25 17.9423V4.05774C4.25 3.56544 4.4282 3.14108 4.7846 2.78466C5.14102 2.42826 5.56537 2.25006 6.05768 2.25006H13L18.75 8.00001V11.0827H17.25V8.74999H12.25V3.74999H6.05768C5.98074 3.74999 5.91022 3.78204 5.84612 3.84616C5.78201 3.91026 5.74995 3.98078 5.74995 4.05771V17.9423C5.74995 18.0192 5.78201 18.0898 5.84612 18.1539C5.91022 18.218 5.98074 18.25 6.05768 18.25H12.0577V19.75L6.05768 19.75Z" fill="#262626" />
                                    </g>
                                </svg>

                                <span className="text-[#066A9B] underline">Download Your NB Report with summary</span>
                                <div>
                                    <svg className="mt-0.5 text-[#066A9B] font-bold" width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <mask id="mask0_1388_35" maskUnits="userSpaceOnUse" x="0" y="0" width="28" height="28">
                                        <rect width="24" height="24" fill="#D9D9D9" />
                                    </mask>
                                    <g mask="url(#mask0_1388_35)">
                                        <path d="M9.40002 17.6538L8.34619 16.6L12.9462 12L8.34619 7.4L9.40002 6.34618L15.0538 12L9.40002 17.6538Z" fill="#066A9B" />
                                    </g>
                                </svg>
                                </div>
                            </a>
                        </div>
                        <img src="assets/report-img.webp" className="p-1.5" alt="report image" />
                    </div>
                    <div className="bg-[#FEEF93] flex items-center p-6 rounded-[6px]">
                        <p>You currently have an active subscription. You will be able to access Free Annual NB Score & Report after the subscription period expires.</p>
                        <img src="assets/currently-img.svg" alt="currently image" />
                    </div>
                </div>
            </div>
           <PieChart />
           <LineChart />
           <WhereYouStand />
        </div>

    )
}

export default Gauge