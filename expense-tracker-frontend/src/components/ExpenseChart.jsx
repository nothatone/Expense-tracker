import{ PieChart,Pie,Tooltip,Legend, Cell, ResponsiveContainer} from "recharts";
function ExpenseChart({transactions}){
    const income=transactions.filter(transaction=>transaction.type==="Income").reduce((acc,transaction)=>{
        return acc+transaction.amount
    },0)
    const expense=transactions.filter(transaction=>transaction.type==="Expense").reduce((acc,transaction)=>{
        return acc+transaction.amount
    },0)
    const data =[{
        name:"Expense",
        value:expense
    },
    {
        name:"Income",
        value:income
    }
    ]
        const COLORS=["red","green"]
    return(
        <>
        <ResponsiveContainer width="100%" height={300}>
        <PieChart > 
            <Pie data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}>
                      {data.map((entry,index)=>(
                <Cell
                    key={index}
                    fill={COLORS[index]}/>
            ))}
                </Pie>
        <Tooltip/>
        <Legend/>
        
        </PieChart>
        </ResponsiveContainer>
        </>
    )
}
export default ExpenseChart