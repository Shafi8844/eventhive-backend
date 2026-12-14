import app from "./app";
import config from "./config";
import { initdb } from "./db";

const main =async()=>{
    initdb();
    app.listen(config.port,()=>{
        console.log(`Eventhive app is running on port ${config.port}`)
    })
}
main()