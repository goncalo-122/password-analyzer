import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import analyzePassword from "./testPassword.js"

async function main() {
  const rl = readline.createInterface({ input, output });
  console.log("Type 'exit' to quit.\n");
  
  
  let countPassword=0
  while(true){
    
    const password = await rl.question("Test your password: ");
    
    if (password.toLowerCase() === "exit") { 
        console.log("You tested",countPassword,"password(s)\n")
        break; 
    }
      const result =analyzePassword(password);
      console.log("\n--- Results---\n")
      console.log("Password",password,"\n")
      console.log("Score:",result.score,"\n")
      console.log("Comments\n")
      result.comments.forEach(com => console.log(com,"\n"))

      let color ="\x1b[0m"
      if(result.strength==="weak"){
         color="\x1b[31m";
      }else if(result.strength==="strong"){
         color = "\x1b[32m";
      }else if(result.strength==="relentless"){
        color="\x1b[34m"
      }
      console.log(color+ result.strength +"\x1b[0m\n")
      countPassword+=1
    }


  rl.close();
}

main();
