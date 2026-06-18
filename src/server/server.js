import { createServer } from "miragejs";
import { vaccineSchedule } from "./data/vaccineSchedule";
import babyInfo from "./data/babyInfo.json"; // Vite natively imports JSON files perfectly

export function makeServer() {
  return createServer({
    routes() {
      // Sets a global base URL prefix so your URLs are short and clean
      this.namespace = "api";

      // 1. GET Requests - Automatically maps the route name you type
      this.get("/babyInfo", () => babyInfo);
      this.get("/vaccineSchedule", () => vaccineSchedule);

      // 2. POST Requests - Handle data logic using standard JS functions

      this.post("/addVaccine", (schema, request) => {
        let newVaccine = JSON.parse(request.requestBody);
        newVaccine.id = vaccineSchedule.length + 1;
        vaccineSchedule.push(newVaccine);
        //add vaccine in babyInfo.vaccination
        babyInfo.forEach(baby => {
          baby.vaccinations = baby.vaccinations.push({
            id: newVaccine.id,
            name: newVaccine.name,
            dueMonth:  newVaccine.dueMonth
          })
        });
        return newVaccine;
      });

      // --- PUT Endpoints (Update) ---
      this.put("/updateVaccine/:id", (schema, request) => {
        let id = request.params.id;
        let updatedData = JSON.parse(request.requestBody);
        let vaccinations = babyInfo[0].vaccinations
        let index = vaccinations.findIndex(b => b.id === id);
        if (index !== -1) {
          vaccinations[index] = { ...vaccinations[index], ...updatedData };
          return vaccinations[index];
        }
        return new Response(404, {}, { error: "vaccine not found" });
      });
    },
  });
}
