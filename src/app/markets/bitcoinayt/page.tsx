'use client';
import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// ✅ Dynamically import Plot so it only runs in the browser
const Plot = dynamic(() => import('react-plotly.js'), { ssr: false });


const datasets = {
    '8D-au': [28, 84, 38, 72, 63, 48, 26, 96, 72, 31, 2, 118, 31, 6, 37, 39, 42, 48, 66, 71, 32, 36, 39, 80, 82, 88, 93],
    '8D-ax': [2, 10, 78, 77, 98, 95, 21, 27, 38, 41, 66, 71, 31, 2, 8, 21, 44, 72, 31, 8, 2, 1, 18, 84, 93],
    '8D-aux': [20, 21, 22, 36, 39, 41, 42, 44, 48, 40, 32, 30, 28, 29, 70, 72, 78, 29, 31, 33, 28, 27, 20, 22],
    '8D-augx': [78, 77, 73, 21, 38, 31, 34, 39, 70, 78, 79, 73, 72, 74, 76, 77, 79, 72, 76, 23, 38, 41, 48, 39, 78, 88, 92, 23, 21, 2, 78, 79],
    '1D-original': [36, 39, 37, 33, 39.2, 39.9, 42, 67, 78, 99, 128, 147, 198, 199, 199.7, 276, 843, 72836, 777890, 0.000001, 0.000001, 0.000001, 286780814, 789890284, 12345867890, 3678902842867890]
};

const BitcoinAYTPage = () => {
    const [currentDataset, setCurrentDataset] = useState('8D-au');
    const [chartData, setChartData] = useState<any[]>([]);
    const [layout, setLayout] = useState<any>({});
    const [stats, setStats] = useState({
        '8D-au': { range: '$2 - $118' },
        '8D-ax': { range: '$1 - $98' },
        '8D-aux': { range: '$20 - $78' },
        '8D-augx': { range: '$2 - $92' },
    });

    useEffect(() => {
        updateChart(currentDataset);
    }, [currentDataset]);

    const calculateStats = (data: number[]) => {
        const validData = data.filter(val => val > 0);
        if (validData.length === 0) return { min: 0, max: 0, avg: 0 };
        return {
            min: Math.min(...validData),
            max: Math.max(...validData),
            avg: validData.reduce((a, b) => a + b, 0) / validData.length
        };
    };

    const getHorizontalLines = (data: number[], datasetKey: string) => {
        const stats = calculateStats(data);
        if (datasetKey === '1D-original') {
            return [
                {value: 0.000000810, label: 'Current: $0.000000810', color: '#e74c3c'},
                {value: 3, label: 'Lowest: $3', color: '#f39c12'},
                {value: 38, label: 'Start: $38', color: '#3498db'},
                {value: 1000, label: '$1,000', color: '#95a5a6'},
                {value: 1000000, label: '$1M', color: '#95a5a6'},
                {value: 789890284, label: '$789M', color: '#9b59b6'},
                {value: 3678902842867890, label: 'Peak: $3.68Q', color: '#27ae60'}
            ];
        } else {
            return [
                {value: stats.min, label: `Low: $${stats.min}`, color: '#e74c3c'},
                {value: stats.avg, label: `Avg: $${stats.avg.toFixed(1)}`, color: '#f39c12'},
                {value: stats.max, label: `High: $${stats.max}`, color: '#27ae60'},
                {value: 25, label: '$25', color: '#95a5a6'},
                {value: 50, label: '$50', color: '#95a5a6'},
                {value: 75, label: '$75', color: '#95a5a6'},
                {value: 100, label: '$100', color: '#95a5a6'}
            ];
        }
    };
    
    const updateChart = (datasetKey: string) => {
        const data = datasets[datasetKey as keyof typeof datasets];
        const timePoints = Array.from({length: data.length}, (_, i) => i + 1);
        const logSafeData = data.map(val => val === 0 ? 0.000001 : val);
        const horizontalLines = getHorizontalLines(data, datasetKey);

        const priceTrace = {
            x: timePoints,
            y: logSafeData,
            type: 'scatter',
            mode: 'lines+markers',
            name: `${datasetKey} Price`,
            line: { color: 'hsl(var(--primary))', width: 3 },
            marker: { size: 6, color: 'hsl(var(--primary))' }
        };

        const horizontalTraces = horizontalLines.map(line => ({
            x: [1, timePoints.length],
            y: [line.value, line.value],
            type: 'scatter',
            mode: 'lines',
            name: line.label,
            line: { color: line.color, width: 2, dash: 'dash' },
            showlegend: false
        }));

        const newChartData = [priceTrace, ...horizontalTraces];

        if (datasetKey === '1D-original') {
            const verticalLines = [
                {x: 24, label: 't24: +∞% to 286M'},
                {x: 25, label: 't25: +∞% to 789M'},
                {x: 26, label: 't26: +1.23×10^17% to 3.68Q'}
            ];
            const verticalTraces = verticalLines.map(line => ({
                x: [line.x, line.x],
                y: [0.000001, 3678902842867890],
                type: 'scatter',
                mode: 'lines',
                name: line.label,
                line: { color: '#e74c3c', width: 2, dash: 'dot' },
                showlegend: false
            }));
            newChartData.push(...verticalTraces);
        }

        setChartData(newChartData);

        const newLayout = {
            title: `BITCOINAYT Market Summary - ${datasetKey} Dataset`,
            xaxis: {
                title: `Time Points (t1 to t${timePoints.length})`,
                gridcolor: 'hsl(var(--border))',
                linecolor: 'hsl(var(--border))',
                tickcolor: 'hsl(var(--foreground))',
                color: 'hsl(var(--foreground))',
            },
            yaxis: {
                title: 'Price (USD, Log Scale)',
                type: 'log',
                range: datasetKey === '1D-original' ? [-7, 16] : [0, 2.5],
                gridcolor: 'hsl(var(--border))',
                linecolor: 'hsl(var(--border))',
                tickcolor: 'hsl(var(--foreground))',
                color: 'hsl(var(--foreground))',

            },
            plot_bgcolor: 'hsl(var(--background))',
            paper_bgcolor: 'hsl(var(--background))',
            font: {
                family: 'Inter, sans-serif',
                color: 'hsl(var(--foreground))'
            },
            annotations: horizontalLines.map(line => ({
                x: timePoints.length,
                xref: 'x',
                y: Math.log10(line.value),
                yref: 'y',
                text: line.label,
                showarrow: false,
                xanchor: 'left',
                font: { size: 10, color: line.color }
            })),
            legend: {
                x: 0.02,
                y: 0.98,
                bgcolor: 'hsla(var(--background), 0.8)',
                bordercolor: 'hsl(var(--border))',
                borderwidth: 1
            },
            autosize: true,
            margin: { l: 80, r: 20, t: 80, b: 50 },
        };
        setLayout(newLayout);
    };

    return (
        <div className="container mx-auto p-4 bg-background text-foreground">
            <h1 className="text-3xl font-bold text-center font-headline">BITCOINAYT Market Summary</h1>
            <p className="text-center text-muted-foreground mb-6">Advanced Dynamic Analysis - Logarithmic Price Chart (10^-7 to 10^15)</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-primary text-primary-foreground p-4 rounded-lg text-center shadow-md">
                    <h3>8-Day Range</h3>
                    <div className="font-bold text-lg">$2 - $118</div>
                </div>
                <div className="bg-primary text-primary-foreground p-4 rounded-lg text-center shadow-md">
                    <h3>Current Dataset</h3>
                    <div className="font-bold text-lg">{currentDataset}</div>
                </div>
                <div className="bg-primary text-primary-foreground p-4 rounded-lg text-center shadow-md">
                    <h3>Data Points</h3>
                    <div className="font-bold text-lg">{datasets[currentDataset as keyof typeof datasets].length}</div>
                </div>
                <div className="bg-primary text-primary-foreground p-4 rounded-lg text-center shadow-md">
                    <h3>Volatility</h3>
                    <div className="font-bold text-lg">High</div>
                </div>
            </div>

            <div className="text-center mb-6">
                <label htmlFor="datasetSelector" className="mr-2 font-bold">Select Dataset:</label>
                <select id="datasetSelector" value={currentDataset} onChange={(e) => setCurrentDataset(e.target.value)}
                    className="p-2 rounded-md border-2 border-primary bg-background">
                    {Object.keys(datasets).map(key => (
                        <option key={key} value={key}>{key} ({datasets[key as keyof typeof datasets].length} points)</option>
                    ))}
                </select>
            </div>

            <div className="w-full h-[700px] bg-card rounded-lg shadow-lg p-4">
                 <Plot
                    data={chartData}
                    layout={layout}
                    useResizeHandler
                    className="w-full h-full"
                    config={{ responsive: true }}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
                {Object.entries(stats).map(([key, value]) => (
                     <div key={key} className="bg-muted p-4 rounded-lg border-l-4 border-primary">
                        <div className="text-sm text-muted-foreground">{key} Range</div>
                        <div className="text-lg font-bold">{value.range}</div>
                    </div>
                ))}
            </div>

            <div className="bg-destructive/20 border border-destructive/50 text-destructive-foreground p-6 rounded-lg text-center mt-6">
                <h3 className="font-bold text-lg mb-2">⚠️ Investment Disclaimer</h3>
                <p><strong>Investing in digital currencies involves significant risk.</strong> Prices are highly volatile and may be affected by market, regulatory, or technological factors. The extreme values shown are speculative projections. Please do your own research before investing. Past performance does not indicate future results.</p>
            </div>
        </div>
    );
};

export default BitcoinAYTPage;
