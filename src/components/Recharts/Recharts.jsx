import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
    LabelList,
} from "recharts";

// আলাদা রঙের লিস্ট
const colors = [
    '#0088FE', '#FFBB28', '#00C49F', '#FF8042'
];



// Custom Sharp Mountain Peak Bar
const MountainPeakBar = ({ x, y, width, height, fill }) => {
    const peakX = x + width / 2;
    const peakY = y;
    const baseLeftX = x;
    const baseRightX = x + width;
    const baseY = y + height;

    // Left slope + Right slope দিয়ে sharp mountain বানানো
    const path = `
        M ${baseLeftX},${baseY}
        Q ${peakX},${y + height / 2} ${peakX},${peakY}
        Q ${peakX},${y + height / 2} ${baseRightX},${baseY}
        Z
    `;

    return (
        <g>
            <defs>
                <linearGradient id={`grad-${x}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={fill} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={fill} stopOpacity={0.4} />
                </linearGradient>
            </defs>
            <path d={path} fill={`url(#grad-${x})`} stroke={fill} strokeWidth="1" />
        </g>
    );
};



const Recharts = ({ bookedList }) => {
    return (
        <ResponsiveContainer width="100%" height={500}>
            <BarChart
                data={bookedList}
                margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
                barCategoryGap="30%"
            >
                <XAxis dataKey="name" textAnchor="middle" height={100} interval={0} />
                <YAxis />
                <Tooltip />
                {/* <Bar dataKey="consultationFee" shape={<MountainBar />}> */}
                <Bar dataKey="consultationFee" shape={<MountainPeakBar />}>
                    {bookedList.map((entry, index) => (
                        <Cell key={index} fill={colors[index % colors.length]} />
                    ))}
                    <LabelList dataKey="consultationFee" position="top" fill="#333" fontSize={12} />
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default Recharts;
