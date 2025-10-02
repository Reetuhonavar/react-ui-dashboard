import React, { useState } from "react";
import ReactECharts from "echarts-for-react";

function PieChart() {
    const [score] = useState(13);

    const option = {
        title: {
            text: 'Total\nAccounts\n13', // use \n for line break
            left: 'center',
            top: 'center',
            textStyle: {
                color: '#333',
                fontSize: 14,
                fontWeight: 600,
                lineHeight: 18,
                textAlign: 'center'
            },
        },
        series: [
            {
                type: 'pie',
                radius: ['70%', '90%'],
                label: { show: false },
                data: [
                    { value: 5, name: 'Closed credit cards', itemStyle: { color: '#7E79DD' } },
                    { value: 2, name: 'Closed loans', itemStyle: { color: '#FDE866' } },
                    { value: 4, name: 'Open credit cards', itemStyle: { color: '#99DBEA' } },
                    { value: 2, name: 'Open loans', itemStyle: { color: '#67D995' } },
                ],
            },
        ],
    };

    return (
        <div className="grid lg:grid-cols-[2fr_1fr] grid-cols-1 gap-4 bg-white rounded-xl shadow-md w-full p-4 xl:p-10">
            {/* Left Section */}
            <div>
                <div className="flex justify-between items-center">
                    <h3 className="flex gap-2 mt-2 text-center text-sm text-[#046899] font-bold">
                        Your Accounts <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <mask id="mask0_12_251" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                                <rect width="24" height="24" fill="#D9D9D9" />
                            </mask>
                            <g mask="url(#mask0_12_251)">
                                <path d="M11.25 16.75H12.75V11H11.25V16.75ZM12 9.28845C12.2289 9.28845 12.4207 9.21105 12.5755 9.05625C12.7303 8.90145 12.8077 8.70963 12.8077 8.48078C12.8077 8.25194 12.7303 8.06012 12.5755 7.9053C12.4207 7.7505 12.2289 7.6731 12 7.6731C11.7712 7.6731 11.5793 7.7505 11.4245 7.9053C11.2697 8.06012 11.1923 8.25194 11.1923 8.48078C11.1923 8.70963 11.2697 8.90145 11.4245 9.05625C11.5793 9.21105 11.7712 9.28845 12 9.28845ZM12.0017 21.5C10.6877 21.5 9.45271 21.2506 8.29658 20.752C7.14043 20.2533 6.13475 19.5765 5.27953 18.7217C4.4243 17.8669 3.74724 16.8616 3.24836 15.706C2.74947 14.5504 2.50003 13.3156 2.50003 12.0017C2.50003 10.6877 2.74936 9.45268 3.24803 8.29655C3.7467 7.1404 4.42345 6.13472 5.27828 5.2795C6.13313 4.42427 7.13837 3.74721 8.29401 3.24833C9.44962 2.74944 10.6844 2.5 11.9983 2.5C13.3123 2.5 14.5473 2.74933 15.7034 3.248C16.8596 3.74667 17.8653 4.42342 18.7205 5.27825C19.5757 6.1331 20.2528 7.13834 20.7517 8.29398C21.2505 9.44959 21.5 10.6844 21.5 11.9983C21.5 13.3122 21.2506 14.5473 20.752 15.7034C20.2533 16.8596 19.5766 17.8652 18.7217 18.7205C17.8669 19.5757 16.8616 20.2527 15.706 20.7516C14.5504 21.2505 13.3156 21.5 12.0017 21.5ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76664 19.225 7.87498 17.675 6.32498C16.125 4.77498 14.2333 3.99997 12 3.99997C9.76667 3.99997 7.87501 4.77498 6.32501 6.32498C4.77501 7.87498 4.00001 9.76664 4.00001 12C4.00001 14.2333 4.77501 16.125 6.32501 17.675C7.87501 19.225 9.76667 20 12 20Z" fill="#004364" />
                            </g>
                        </svg>
                    </h3>
                    {/* Filter Buttons */}
                    <div className="flex bg-gray-100 rounded-full p-1">
                        <button className="bg-[#066A9B] text-white px-4 py-1 rounded-[6px] text-sm">
                            All
                        </button>
                        <button className="px-4 py-1 text-sm">Open</button>
                        <button className="px-4 py-1 text-sm">Closed</button>
                    </div>

                </div>
                <div className="flex flex-col md:flex-row justify-evenly items-center gap-4">
                    {/* Chart */}
                    <div className="flex flex-col items-center xl:mb-0 mb-4">
                        <div className="w-40 h-40">
                            <ReactECharts option={option} style={{ height: "200px", width: "200px" }} />
                        </div>

                    </div>

                    {/* Legend */}
                    <div className="flex flex-col gap-2 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
                            Closed credit cards - 4
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                            Closed loans - 1
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-cyan-400 rounded-full"></span>
                            Open credit cards - 2
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                            Open loans - 6
                        </div>
                    </div>
                </div>
            </div>


            {/* Right Section */}
            <div className="flex flex-col mt-4 lg:mt-0 gap-4">
                <div className="bg-white rounded-lg shadow-sm">
                    <div className="flex gap-3">
                        <div>
                            <svg width="48" height="152" viewBox="0 0 48 152" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="48" height="152" fill="#E0F9FF" />
                                <mask id="mask0_9_168" maskUnits="userSpaceOnUse" x="12" y="24" width="24" height="24">
                                    <rect x="12" y="24" width="24" height="24" fill="#D9D9D9" />
                                </mask>
                                <g mask="url(#mask0_9_168)">
                                    <path d="M13.8655 44.5L24 27.0001L34.1346 44.5H13.8655ZM16.45 43H31.55L24 30L16.45 43ZM24 41.8077C24.2289 41.8077 24.4207 41.7303 24.5755 41.5755C24.7303 41.4207 24.8077 41.2288 24.8077 41C24.8077 40.7711 24.7303 40.5793 24.5755 40.4245C24.4207 40.2697 24.2289 40.1923 24 40.1923C23.7712 40.1923 23.5794 40.2697 23.4246 40.4245C23.2698 40.5793 23.1924 40.7711 23.1924 41C23.1924 41.2288 23.2698 41.4207 23.4246 41.5755C23.5794 41.7303 23.7712 41.8077 24 41.8077ZM23.2501 39.1923H24.75V34.1923H23.2501V39.1923Z" fill="#00A6CA" />
                                </g>
                            </svg>
                        </div>
                        <div className="p-2 md:p-1">
                            <h4 className="font-semibold text-gray-700">
                                Total Disputes <span className="float-right text-lg">12</span>
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">
                                Learn more about credit reporting and related policies.
                            </p>
                            <a href="#" className="text-blue-500 text-sm mt-1 inline-block">
                                Read More
                            </a>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm">
                    <div className="flex gap-3">
                        <div>
                            <svg width="48" height="90" viewBox="0 0 48 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="48" height="90" fill="#E0F9FF" />
                                <mask id="mask0_9_177" maskUnits="userSpaceOnUse" x="12" y="24" width="24" height="24">
                                    <rect x="12" y="24" width="24" height="24" fill="#D9D9D9" />
                                </mask>
                                <g mask="url(#mask0_9_177)">
                                    <path d="M17 28V34.1788V34.1538V44V28ZM19.25 37.75H22.7981C22.9224 37.4628 23.0673 37.1958 23.2327 36.949C23.3981 36.7022 23.584 36.4692 23.7903 36.25H19.25V37.75ZM19.25 41.75H22.2807C22.2231 41.5 22.1849 41.25 22.1663 41C22.1477 40.75 22.1487 40.5 22.1692 40.25H19.25V41.75ZM17.3077 45.5C16.8026 45.5 16.375 45.325 16.025 44.975C15.675 44.625 15.5 44.1974 15.5 43.6922V28.3077C15.5 27.8026 15.675 27.375 16.025 27.025C16.375 26.675 16.8026 26.5 17.3077 26.5H25.25L30.5 31.7499V34.5096C30.2602 34.4147 30.0153 34.3426 29.7654 34.2932C29.5154 34.2439 29.2602 34.2058 29 34.1788V32.4999H24.5V28H17.3077C17.2308 28 17.1602 28.032 17.0961 28.0961C17.032 28.1602 17 28.2308 17 28.3077V43.6922C17 43.7692 17.032 43.8397 17.0961 43.9038C17.1602 43.9679 17.2308 44 17.3077 44H23.2077C23.4038 44.2974 23.6237 44.5721 23.8673 44.824C24.1109 45.0759 24.375 45.3012 24.6596 45.5H17.3077ZM28.5 43.1538C29.2449 43.1538 29.8734 42.8977 30.3856 42.3856C30.8977 41.8734 31.1538 41.2449 31.1538 40.5C31.1538 39.7551 30.8977 39.1266 30.3856 38.6144C29.8734 38.1022 29.2449 37.8461 28.5 37.8461C27.7551 37.8461 27.1266 38.1022 26.6144 38.6144C26.1022 39.1266 25.8461 39.7551 25.8461 40.5C25.8461 41.2449 26.1022 41.8734 26.6144 42.3856C27.1266 42.8977 27.7551 43.1538 28.5 43.1538ZM33.6 46.6442L30.8615 43.9057C30.5243 44.1519 30.1548 44.3381 29.7529 44.4644C29.3509 44.5907 28.9333 44.6538 28.5 44.6538C27.3461 44.6538 26.3654 44.25 25.5577 43.4423C24.75 42.6346 24.3461 41.6538 24.3461 40.5C24.3461 39.3461 24.75 38.3654 25.5577 37.5577C26.3654 36.75 27.3461 36.3461 28.5 36.3461C29.6538 36.3461 30.6346 36.75 31.4423 37.5577C32.25 38.3654 32.6538 39.3461 32.6538 40.5C32.6538 40.9333 32.5907 41.3509 32.4644 41.7529C32.3381 42.1548 32.1519 42.5243 31.9057 42.8615L34.6442 45.6L33.6 46.6442Z" fill="#00A6CA" />
                                </g>
                            </svg>
                        </div>
                        <div className="p-1 md:p-1">
                            <div className="flex justify-evenly gap-36">
                                <h4 className="font-semibold text-gray-700">
                                    Total Enquiries
                                </h4>
                                <span className="float-right text-lg">05</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">(In last 3 years)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PieChart