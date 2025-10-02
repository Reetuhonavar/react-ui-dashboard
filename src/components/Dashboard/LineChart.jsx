import React from "react";
import ReactECharts from "echarts-for-react";

function LineChart() {
    const option = {
        grid: { left: "6%", right: "6%", bottom: "10%", top: "15%", containLabel: true },
        xAxis: {
            type: "category",
            data: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
                color: "#9CA3AF",
                interval: 0,
            },
        },
        yAxis: {
            type: "value",
            min: 300,
            max: 900,
            interval: 100,
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: { lineStyle: { color: "#E5E7EB" } },
            axisLabel: { color: "#9CA3AF" },
        },
        series: [
            {
                data: [
                    { value: "-", itemStyle: { color: "transparent" } },
                    { value: "-", itemStyle: { color: "transparent" } },
                    { value: "-", itemStyle: { color: "transparent" } },
                    { value: 520, labelBg: "#0369A1" },
                    { value: 580, labelBg: "#0369A1" },
                    { value: 493, labelBg: "#22c55e" },
                    { value: 510, labelBg: "#eab308" },
                    { value: "-", itemStyle: { color: "transparent" } },
                    { value: "-", itemStyle: { color: "transparent" } },
                    { value: "-", itemStyle: { color: "transparent" } },
                    { value: "-", itemStyle: { color: "transparent" } },
                    { value: "-", itemStyle: { color: "transparent" } },
                ],
                type: "line",
                smooth: true,
                symbol: "circle",
                symbolSize: 8,
                connectNulls: false,
                lineStyle: { color: "#0284C7", width: 2 },
                itemStyle: {
                    color: "#0284C7",
                    borderColor: "#fff",
                    borderWidth: 2,
                },
                label: {
                    show: true,
                    formatter: (p) =>
                        p.value !== "-"
                            ? `{val|${p.value}} +`
                            : "",
                    backgroundColor: (p) => p.data.labelBg,
                    borderRadius: 6,
                    padding: [4, 8],
                    color: "#fff",
                    fontSize: 12,
                    rich: {
                        val: { fontWeight: 600 },
                    },
                    position: "top",
                },
            },
        ],
        tooltip: {
            trigger: "axis",
            axisPointer: { type: "line" },
        },
    };

    return (
        <div className="bg-[#F7F9FA] rounded-xl shadow-md p-4 lg:p-10">
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
                <h2 className="text-[#046899] font-bold text-sm uppercase">NB Score History</h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <mask id="mask0_8_908" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                        <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_8_908)">
                        <path d="M11.25 16.75H12.75V11H11.25V16.75ZM12 9.28845C12.2289 9.28845 12.4207 9.21105 12.5755 9.05625C12.7303 8.90145 12.8077 8.70963 12.8077 8.48078C12.8077 8.25194 12.7303 8.06012 12.5755 7.9053C12.4207 7.7505 12.2289 7.6731 12 7.6731C11.7712 7.6731 11.5793 7.7505 11.4245 7.9053C11.2697 8.06012 11.1923 8.25194 11.1923 8.48078C11.1923 8.70963 11.2697 8.90145 11.4245 9.05625C11.5793 9.21105 11.7712 9.28845 12 9.28845ZM12.0017 21.5C10.6877 21.5 9.45271 21.2506 8.29658 20.752C7.14043 20.2533 6.13475 19.5765 5.27953 18.7217C4.4243 17.8669 3.74724 16.8616 3.24836 15.706C2.74947 14.5504 2.50003 13.3156 2.50003 12.0017C2.50003 10.6877 2.74936 9.45268 3.24803 8.29655C3.7467 7.1404 4.42345 6.13472 5.27828 5.2795C6.13313 4.42427 7.13837 3.74721 8.29401 3.24833C9.44962 2.74944 10.6844 2.5 11.9983 2.5C13.3123 2.5 14.5473 2.74933 15.7034 3.248C16.8596 3.74667 17.8653 4.42342 18.7205 5.27825C19.5757 6.1331 20.2528 7.13834 20.7517 8.29398C21.2505 9.44959 21.5 10.6844 21.5 11.9983C21.5 13.3122 21.2506 14.5473 20.752 15.7034C20.2533 16.8596 19.5766 17.8652 18.7217 18.7205C17.8669 19.5757 16.8616 20.2527 15.706 20.7516C14.5504 21.2505 13.3156 21.5 12.0017 21.5ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76664 19.225 7.87498 17.675 6.32498C16.125 4.77498 14.2333 3.99997 12 3.99997C9.76667 3.99997 7.87501 4.77498 6.32501 6.32498C4.77501 7.87498 4.00001 9.76664 4.00001 12C4.00001 14.2333 4.77501 16.125 6.32501 17.675C7.87501 19.225 9.76667 20 12 20Z" fill="#004364" />
                    </g>
                </svg>

            </div>

            <p className="text-sm mb-4">
                Trended view of the changes in your NB Score with every refresh.
            </p>

            {/* Layout */}
            <div className="grid md:grid-cols-[2fr_1fr] grid-cols-1 gap-4">
                {/* Chart */}
                <ReactECharts option={option} style={{ height: "250px", width: "100%" }} />

                {/* Right panel */}
                <div className="bg-gray-50 rounded-lg p-3 shadow-inner">
                    <h3 className="font-bold text-black border-b pb-1 mb-2">August 2022</h3>
                    <ul className="space-y-2 text-sm">
                        <li className="flex justify-between">
                            <span className="flex items-center gap-2 font-bold"><span><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 1L1 11" stroke="#008A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2.67188 1H11.0052V9.33333" stroke="#008A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            </span>493</span>
                            <span>18/08/2022</span>
                        </li>
                        <li className="flex justify-between">
                            <span className="flex items-center gap-2 font-bold"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.0001 11L1.00012 1" stroke="#EB0000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2.672 11.0003H11.0053V2.66699" stroke="#EB0000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                                490</span>
                            <span>16/08/2022</span>
                        </li>
                        <li className="flex justify-between">
                            <span className="flex items-center gap-2 font-bold"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.0002 0.999878L1.00024 10.9999" stroke="#008A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M2.67212 0.999878H11.0055V9.33321" stroke="#008A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                                510</span>
                            <span>14/08/2022</span>
                        </li>
                        <li className="flex justify-between">
                            <span className="flex items-center gap-2 font-bold"><svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.0711 7.99978H1.92893" stroke="#00A6CA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M10.1797 2.1084L16.0722 8.00095L10.1797 13.8935" stroke="#00A6CA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                                509</span>
                            <span>12/08/2022</span>
                        </li>
                        <li className="flex justify-between">
                            <span className="flex items-center gap-1 text-gray-400">N/H</span>
                            <span>09/08/2022</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default LineChart;
