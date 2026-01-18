import { randomUUID } from "crypto";
import { EventRepositoryDatabase } from "../../infrastructure/repositories/EventRepositoryDatabase.js";
import type { IDGenerator } from "../../domain/interfaces/id-generator.interface.js";
import { EventController } from "../controllers/v2/EventController.js";
import { CreateEventUseCase } from "../../application/usecases/CreateEventUseCase.js";
import { GetAllEventsUseCase } from "../../application/usecases/GetAllEventsUseCase.js";
import { GetEventByIdUseCase } from "../../application/usecases/GetEventByIdUseCase.js";
import { UpdateEventUseCase } from "../../application/usecases/UpdateEventUseCase.js";
import { DeleteEventUseCase } from "../../application/usecases/DeleteEventUseCase.js";

class CryptoIdGenerator implements IDGenerator {
  generate(): string {
    return randomUUID();
  }
}

const eventRepository = new EventRepositoryDatabase();
const idGenerator = new CryptoIdGenerator();

export const eventController = new EventController(
  new CreateEventUseCase(eventRepository, idGenerator),
  new GetAllEventsUseCase(eventRepository),
  new GetEventByIdUseCase(eventRepository),
  new UpdateEventUseCase(eventRepository),
  new DeleteEventUseCase(eventRepository)
);