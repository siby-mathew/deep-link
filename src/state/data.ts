import { getDefaultDateRange } from "@utils/index";
import { DB } from "../db";

import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const dataState = atomWithStorage("data", DB);

export const dateRange = atom(getDefaultDateRange());

type Settings = {
  hideNonBillable: boolean;
};

export const settings = atomWithStorage<Settings>("settings", {
  hideNonBillable: false,
});
