import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({logger: true});

server.register(cors, {
    origin: "*"
});

const teams = [ 
    { id: 1, name: "McLaren", base: "Reino Unido" },
    { id: 2, name: "Ferrari", base: "Itália" },
    { id: 3, name: "Mercedes", base: "Alemanha" }
 ];

const drivers = [
    { id: 1, name: "Lando Norris", teamId: 1 },
    { id: 2, name: "Oscar Piastri", teamId: 1 },
    { id: 3, name: "Charles Leclerc", teamId: 2 },
    { id: 4, name: "Carlos Sainz", teamId: 2 },
    { id: 5, name: "Lewis Hamilton", teamId: 3 },
    { id: 6, name: "George Russell", teamId: 3 }
];

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200)

    return teams;
})

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200)
    return drivers
});

interface DriverParams{
    id: string;
}

server.get<{Params: DriverParams}>("/drivers/:id", async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d)=> d.id === id);
    if(driver){
        response.type("application/json").code(200)
        return driver;
    }else{
        response.type("application/json").code(404)
        return {message: "Driver not found"};
    }
}) 



server.listen({port:3333} , () => {
    console.log("Server init");
})
