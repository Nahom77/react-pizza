type Status = "idle" | "loading" | "error";

type Position = {
  latitude: number;
  longitude: number;
};

export interface UserState {
  username: string;
  status: Status;
  position: Position | null;
  address: string;
  error?: string;
}
