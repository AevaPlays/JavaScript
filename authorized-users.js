authorized-users
Files to submit
authorized-users.js
Functional requirements
TOP SECRET

Secret missions require discretionary access to information. But sometimes, the identities of users who are permitted access to that information must also be kept secret.

You'll need to implement a function isAuthorizedUser which returns a new function which can be used to validate if a particular id is authorized. The following usage should be possible:

const check = isAuthorizedUser([1, 2, 3])

console.log(check(5))
console.log(check(4))
console.log(check(3))
console.log(check(2))
console.log(check(1))

console.log(isAuthorizedUser([4, 5, 6])(10))
console.log(isAuthorizedUser(['A', 'B', 'C'])('C'))
Which outputs

false
false
true
true
true
false
true
Resources
Currying