import { useState } from "react"
import ReactApexChart from "react-apexcharts"

const GraficoDonut = () => {
    const seriesData = [30, 10, 20]
    const labels = ['SINPE', 'PAYPAL', 'OTRO']

    const [state] = useState<{ series: number[]; options: any }>({
        series: seriesData,
        options: {
            chart: {
                type: 'donut',
            },
            labels,
            colors: ['#66CDAA', '#7B5FA8', '#D6CFC0'],
            plotOptions: {
                pie: {
                    startAngle: -90,
                    endAngle: 270,
                },
            },
            dataLabels: {
                enabled: false,
            },
            fill: {
                type: 'solid',
            },
            legend: {
                position: 'bottom',
                horizontalAlign: 'center',
                fontSize: '13px',
                markers: {
                    size: 6,
                },
                itemMargin: {
                    horizontal: 8,
                    vertical: 4,
                },
                formatter: function (val: string, opts: any) {
                    return val + ' - ' + seriesData[opts.seriesIndex]
                },
            },
            title: {
                text: 'Por método',
                style: {
                    fontSize: '20px',
                    color: '#7B5FA8',
                },
            },
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        legend: { position: 'bottom' },
                        title: { style: { fontSize: '15px' } },
                    },
                },
            ],
        },
    })

    return (
        <div className="flex h-full w-full flex-col items-center justify-center">
            <div id="chart" className="w-full">
                <ReactApexChart
                    options={state.options}
                    series={state.series}
                    type="donut"
                    width="100%"
                />
            </div>
            <div id="html-dist"></div>
        </div>
    )
}

export default GraficoDonut