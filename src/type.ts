export type PasswordAnalysis = {
  score: number;
  comments: string[];
  strength:string
};

export type Rule = {
 condition:boolean,
 points:number,
 ok:string,
 fail:string
};