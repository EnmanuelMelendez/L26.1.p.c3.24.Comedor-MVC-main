import Cl_mComensal from "../models/Cl_mComensal";

export interface I_vComedor {
  onNuevoComensal(callback: () => void): void;
  mostrarComensales({
    Comensales,
    cantidadComensales,
    nombreUltimoComensal,
    MayorConsumo,
    empanadasRestantes,
    pastelitosRestantes,
    jugosRestantes,
    dineroRecibido,
  }: {
    Comensales: Cl_mComensal[];
    cantidadComensales: number;
    nombreUltimoComensal: string;
    MayorConsumo: number;
    empanadasRestantes: number;
    pastelitosRestantes: number;
    jugosRestantes: number;
    dineroRecibido: number;
  }): void;
}
