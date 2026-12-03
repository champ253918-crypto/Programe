export function Time(time:string){
    const formattedDate: string = time.replace("T", " ").split(".")[0];
    return formattedDate;
}