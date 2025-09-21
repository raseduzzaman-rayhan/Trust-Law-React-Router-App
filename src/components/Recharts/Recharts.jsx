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

// Custom Mountain-Triangle Bar
const MountainBar = ({ x, y, width, height, fill }) => {
    const baseWidth = width * 0.6;
    const peakOffset = 0;

    const points = [
        `${x + (width - baseWidth) / 2},${y + height}`,   // left base
        `${x + width / 2},${y - peakOffset}`,             // top peak
        `${x + width - (width - baseWidth) / 2},${y + height}` // right base
    ].join(" ");

    return (
        <g>
            <defs>
                <linearGradient id={`grad-${x}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={fill} stopOpacity={0.8} />
                    <stop offset="100%" stopColor={fill} stopOpacity={0.3} />
                </linearGradient>
            </defs>
            <polygon points={points} fill={`url(#grad-${x})`} stroke={fill} strokeWidth="1" />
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
                <Bar dataKey="consultationFee" shape={<MountainBar />}>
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
