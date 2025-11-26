function createBankAccount(){
    let balance = 0;
    let transactionHistory = [];
    return {
        deposit: function (amount){
            if(amount>0){
                balance += amount;
                transactionHistory.push(`Deposited: Rs.${amount}`);
                console.log(`Deposited Rs.${amount}. Current Balance: Rs.${balance}`);
            } else{
                console.log("Invalid deposit amount");
            }
        },
        withdraw: function (amount){
            if(amount<=0){
                console.log("Invalid withdrawal amount");
                return;
            }
            if(amount>balance){
                console.log("Insufficient balance");
                transactionHistory.push(`Failed withdrawal attempt: Rs.${amount}`);
            } else{
                balance-=amount;
                transactionHistory.push(`Withdrew: Rs.${amount}`);
                console.log(`Withdrew Rs.${amount}. Current Balance: Rs.${balance}`);
            }
        },
        checkBalance: function(){
            console.log("Current Balance: Rs."+balance);
            return balance;
        },
        getHistory: function(){
            console.log("Transaction History:", transactionHistory);
            return transactionHistory;
        }
    };
}

const account = createBankAccount();
account.deposit(500);
account.withdraw(200);
account.withdraw(400);
console.log(account.balance);
account.checkBalance();
account.getHistory();