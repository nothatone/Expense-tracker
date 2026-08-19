function RecentTransactions({ transactions }) {

    const recentTransactions = [...transactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 3);

    return (
        <div className="recent-section">

            <h2>Recent Transactions</h2>

            {recentTransactions.length === 0 ? (
                <p>No transactions yet.</p>
            ) : (
                <div className="recent-list">

                    {recentTransactions.map((transaction) => (

                        <div
                            className="recent-transaction"
                            key={transaction.id}
                        >

                            <div>
                                <h3>{transaction.title}</h3>

                                <p>
                                    {transaction.category} • {transaction.type}
                                </p>
                            </div>

                            <div className="recent-details">

                                <p className={
                                    transaction.type === "Income"
                                        ? "income"
                                        : "expense"
                                }>
                                    {transaction.type === "Income" ? "+" : "-"}₹
                                    {transaction.amount.toLocaleString("en-IN")}
                                </p>

                                <p>
                                    {new Date(transaction.date)
                                        .toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric"
                                        })}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default RecentTransactions;