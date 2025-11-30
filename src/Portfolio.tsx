import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import data from "./data.json";

const newData = data.data;

function Portfolio() {
  return (
    <div className="p-6 lg:px-20">
      <h1 className="text-3xl font-semibold mb-6">Portfolio</h1>
      <div className="flex flex-col w-[80%] h-[500px] bg-white px-8 py-4">
        {/* <h2 className="to-blue-500 font-bold text-3xl py-4">Portfolio</h2> */}
        <div className="flex-1">
          <ResponsiveContainer>
            <LineChart
              data={newData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid horizontal={true} vertical={false} strokeLinejoin="bevel" />
              <XAxis dataKey="date" />
              <YAxis/>
              <Line
                type="monotone"
                dataKey="NAV"
                stroke="#8884d8"
                dot={false}
                strokeWidth={4}
              />
              {/* <Line type="monotone" dataKey="NAV" stroke="#82ca9d" /> */}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
