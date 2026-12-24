import type { NewEvent, Proof, StudentService } from "../../types/student.ts";
import { gainBetween, type Gain } from "../../utils/rewards.ts";
import { createLocalStudentService } from "./localStudentService.ts";

/** What is kept in this browser when no child has signed in */
export const deviceStudent = createLocalStudentService();

let current: StudentService = deviceStudent;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
let unsubscribe = current.subscribe(emit);

/** Called on sign-in and sign-out: every page then shows the other data */
export function switchStudent(next: StudentService) {
  unsubscribe();
  current = next;
  unsubscribe = current.subscribe(emit);
  emit();
}

export const studentService: StudentService = {
  get: () => current.get(),
  status: () => current.status(),
  subscribe: (l) => { listeners.add(l); return () => { listeners.delete(l); }; },
  saveProfile: (p) => current.saveProfile(p),
  addEvent: (e, proof) => current.addEvent(e, proof),
  buy: (id) => current.buy(id),
  wear: (change) => current.wear(change),
};

/** Records a finished activity and tells what it brought */
export function finishActivity(event: NewEvent, proof?: Proof): Gain {
  const before = studentService.get().events;
  studentService.addEvent(event, proof);
  return gainBetween(before, studentService.get().events, Date.now());
}
