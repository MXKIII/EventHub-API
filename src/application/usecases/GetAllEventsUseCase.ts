import { Event } from "../../domain/entities/events.js";
import type { EventRepositoryInterface } from "../../domain/interfaces/eventRepositoryInterface.js";

export class GetAllEventsUseCase {
  constructor(private readonly eventRepository: EventRepositoryInterface) {}

  async execute(): Promise<Event[]> {
    return this.eventRepository.findAll();
  }
}