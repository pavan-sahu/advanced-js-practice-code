const accountId = 144553  // Const value cannot be changed or overwritten
let accountEmail = "pav@gmail.com" // Let value can be changed outside it's scope
var accountPassword = "12345"  // Stop using var because it's scope is global still value can be changed
accountCity = "Mumbai"  
let accountState

// accountId = 234523
//console.log(accountId);

accountEmail = "xyz@gmail.com"
accountPassword = "xyzas"
accountCity = "Bihar"

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

console.table([accountEmail, accountPassword, accountCity, accountState]);