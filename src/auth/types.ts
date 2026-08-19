export interface PayloadType {
 email: string;
 userId: number;
 artistId?: number | null;
}

export type Enable2FAType = {
 secret: string | null;
};