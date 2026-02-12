let users = [];

function createuser(users, name, balance) {
    let newuser = {
        name: name,
        balance: balance,
        transactions: []
    };
    users.push(newuser);
    return users;
}
users = createuser(users, "a", 1000);
users = createuser(users, "b", 500)

console.log(users);


function deposit(users,username,amount){
    for (let i=0; i< users.length; i++)
    if (username === users[i].name){
        users[i].balance +=amount;
        users[i].transactions.push({
            type: "deposit",
            amount : amount
        });
        break;
    }
    return users;
}

function withdraw( users, username, amount){
    for ( let i =0; i<users.length; i++){
        if (username === users[i].name){
            if (users[i].balance < amount)
            users[i].balance -= amount;
            users[i].transactions.push({ type: "withdraw", amount: amount});
            break;
        }
    }
    return users;
}

users = deposit (users, "a", 500)
users = withdraw (users, "b", 200)

console.log(users)


function walletReport(users) {
    for (let i = 0; i < users.length; i++) {

        let user = users[i];
        let totalDeposit = 0;
        let totalWithdraw = 0;

        for (let j = 0; j < user.transactions.length; j++) {
            if (user.transactions[j].type === "deposit") {
                totalDeposit += user.transactions[j].amount;
            } else if (user.transactions[j].type === "withdraw") {
                totalWithdraw += user.transactions[j].amount;
            }
        }

        console.log("User:", user.name);
        console.log("Balance:", user.balance);
        console.log("Total Deposits:", totalDeposit);
        console.log("Total Withdrawals:", totalWithdraw);
        console.log("------------------------");
    }
}

// Run report
walletReport(users);
