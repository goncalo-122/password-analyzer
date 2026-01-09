import type { PasswordAnalysis, Rule } from "./type.js";



export default function analyzePassword(password: string): PasswordAnalysis {

    if (!password){
           return {
            score:0,
            comments:["Invalid Password!"],
            strength:"weak"
        };
    }
     
    



    const otherCharacters : string [] =["?","!","#","_"]
    let haveNumbers : boolean= /[0-9]/.test(password)
    let haveCapitalLetters : boolean = /[A-Z]/.test(password)
    let haveLowerCaseletters : boolean = /[a-z]/.test(password)
    let haveOtherCharacters : boolean=otherCharacters.some(char => password.includes(char))
    
    const minLength = 8; 
    const hasMinLength = password.length >= minLength;

    const rules : Rule[] = [
           {
                condition:haveNumbers,
                points:10,
                ok:"You have at least one number [0-9]",
                fail:"**You don´t have numbers [0-9]. It is better to have at least one"
            } ,
            
            {
                condition:haveLowerCaseletters,
                points:10,
                ok:"You have at least one lower case letter [a-z]",
                fail:"**You don´t have lower case letter [a-z]. It is better to have at least one"
            } ,
            
            {
                condition:haveCapitalLetters,
                points:20,
                ok:"You have at least one capital letter [A-Z]",
                fail:"**You don´t have capital letter [A-Z]. It is better to have at least one",
            },
            
            {
                condition:haveOtherCharacters,
                points:40,
                ok:"You have at least one special character [?,!,#,_]",
                fail:"**You don´t have special character [?,!,#,_]. It is better to have at least one"
            },

            { 
                condition:hasMinLength, 
                points: 20, ok: "Your password has at least 8 characters", 
                fail: "**Your password should have at least 8 characters" 
            }
            
    ];
           
    let score=0
    const comments : string[]=[]
    let strength:string

    for(const rule of rules) {
        if(rule.condition){
            score+=rule.points
            comments.push(rule.ok)
        }else{
             comments.push(rule.fail)   
        }
    } 
    if (score<=60){
         strength="weak"
    }else if(score<=80){
        strength="strong"
    }else{
        strength="relentless"
    }
    
    
    return{score,strength,comments};


}