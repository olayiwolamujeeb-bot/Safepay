import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type SpendingPoint = {
  day: string
  spend: number
}

type SpendingChartProps = {
  data: SpendingPoint[]
}

function SpendingChart({ data }: SpendingChartProps) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="spend" stroke="#1D4ED8" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default SpendingChart
