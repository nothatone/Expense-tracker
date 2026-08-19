import{ Bar, Legend, BarChart,XAxis,YAxis,Tooltip,CartesianGrid} from 'recharts'
function CategoryChart({transactions}){
    const categoryTotals = transactions.reduce((totals, transaction)=>{
        if(totals[transaction.category]){
            totals[transaction.category]=totals[transaction.category]+transaction.amount
        }
        else{
            totals[transaction.category]=transaction.amount
        }
        return totals
    },{})
    const data = Object.entries(categoryTotals).map(([category,amount])=>{
        return{
            name:category,
            value:amount
        }
    })

    return(
        <>
        <BarChart  width={500} height={400}
        data={data}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="name" interval={0}/>
            <YAxis/>
            <Tooltip/>
            <Legend/>
            <Bar dataKey="value" fill='Blue'/>

        </BarChart>
    
        
        </>

    )
}


export default CategoryChart