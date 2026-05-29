import {
  push,
  ref
} from "firebase/database";

import { realtimeDb } from "../firebase/firebase";

export const buyProductService = async (
  order: any
) => {

  await push(
    ref(realtimeDb, "orders"),
    order
  );

};