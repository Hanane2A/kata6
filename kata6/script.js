function fizzBuzz(n){

    let answer = [];

    for(let i=1; i<= n ; i++){

        if (i % 3 === 0 && i % 5 === 0){
            answer[i-1]= "FizzBuzz"
        } else if (i % 3 === 0){
            answer[i-1]= "Fizz"
        } else if (i % 5 === 0){
            answer[i-1]= "Buzz";
            
        } else {
            answer[i-1] =i.toString();
            
        }

}
return answer;

}
console.log(fizzBuzz(15));

console.log("===========================================================");


function twoSum (number, target){

    for(let i =0; i < number.length; i++ ){
        for (let j = i; j< number.length; j++){
            if (number[i] + number[j] === target){
                return [i,j];
            }
        }

    }

}

console.log(twoSum([2,7,11,15], 26));
console.log(twoSum([4,6] , 10));


console.log("===========================================================");

function isValid(str){

    const parenthesis = ['(', ')', '{', '}', '[', ']'];

    for (let i =0 ; i <= parenthesis.length ; i++){

        if(str = parenthesis[0] + [1] ){
            return true;

        }

    }



}

