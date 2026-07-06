import { useState } from "react"
import ReactApexChart from "react-apexcharts"
import type { ApexOptions, ApexAxisChartSeries } from "apexcharts"





const GraficoBarra = ({ chartOptions, categories, title }: { chartOptions: any[], categories: string[], title: string }) => {
    const [state] = useState<{ series: ApexAxisChartSeries; options: ApexOptions }>({
        series: chartOptions,
        options: {
            chart: {
                height: 350,
                type: 'bar',
                toolbar: {
                    show: false,
                },
            },
            colors: ['#66CDAA', '#7B5FA8'],
            plotOptions: {
                bar: {
                    borderRadius: 6,
                    columnWidth: '55%',
                },
            },
            dataLabels: {
                enabled: false,
            },
            xaxis: {
                categories: categories,
                axisBorder: {
                    show: false,
                },
                axisTicks: {
                    show: false,
                },
            },
            yaxis: {
                axisBorder: {
                    show: false,
                },
                axisTicks: {
                    show: false,
                },
                labels: {
                    formatter: function (val) {
                        return '₡' + val + 'K'
                    },
                },
            },
            legend: {
                position: 'bottom',
                horizontalAlign: 'left',
                markers: {
                    size: 6,
                },
            },
            title: {
                text: title,
                align: 'left',
                style: {
                    fontSize: '20px',
                    color: '#7B5FA8',
                },
            },
            responsive: [
                {
                    breakpoint: 640,
                    options: {
                        title: { style: { fontSize: '15px' } },
                        plotOptions: { bar: { columnWidth: '70%' } },
                    },
                },
            ],
        },
    })

    return (
        <div className="w-full">
            <div id="chart">
                <ReactApexChart
                    options={state.options}
                    series={state.series}
                    type="bar"
                    height={350}
                    width="100%"
                />
            </div>
        </div>
    )
}

export default GraficoBarra
