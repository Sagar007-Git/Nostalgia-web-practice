function add(a,b) {
    return a + b;
}

function sub(a,b){
    return a-b;
}

/* module.exports = add
 module.exports = sub          cant use this way separetly when we are having multiple function
                                bcoz it override the value */

module.exports = {add,sub} // use the object method

//------------------------------- 


// exports.add = (a,b) => a+b;
// exports.sub = (a,b) => a- b;         --  can be done in this way also!
