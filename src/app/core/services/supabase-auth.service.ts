import { Injectable } from '@angular/core';
import {
  AuthError,
  PostgrestError,
  Session,
  SupabaseClient,
  User,
  createClient,
} from '@supabase/supabase-js';
import { supabaseConfig } from '../config/supabase.config';

type RegisterClientPayload = {
  nombreCompleto: string;
  direccion: string;
  zonaGeografica: string;
  telefono: string;
  email: string;
  password: string;
};

type CreateEmpleadoPayload = {
  nombreCompleto: string;
  email: string;
  password: string;
  rol: string;
  zonaGeografica: string;
};

type EmpleadoListItem = {
  nombre_completo: string;
  email: string;
  rol: string;
  zona_geografica: string;
  disponibilidad: boolean;
  user_id: string;
};

type ClienteListItem = {
  nombre_completo: string;
  email: string;
  direccion: string;
  zona_geografica: string;
  telefono: string;
  estado_financiero: boolean;
};

type OrdenInstalacionItem = {
  id_orden: number;
  fecha_programada: string;
  estado_instalacion: string;
  id_pedido: number;
  id_tecnico?: number;
};

type ProductoServicioItem = {
  id_producto: number;
  nombre_producto: string;
  tipo: string | null;
  precio_unitario: number;
  stock_actual: number;
  stock_minimo: number;
  id_proveedor: number | null;
};

type PedidoItem = {
  id_pedido: number;
  id_cliente: number | null;
  id_empleado_ventas: number | null;
  fecha_solicitud: string;
  validacion_tecnica: string | null;
  validacion_financiera: string | null;
  estado_pedido: string | null;
};

type ProveedorItem = {
  id_proveedor: number;
  nombre_empresa: string;
  contacto_principal: string | null;
  email: string | null;
};

type ReporteTrabajoItem = {
  id_reporte: number;
  id_orden: number;
  fecha_ejecucion: string | null;
  firma_cliente: string | null;
  observaciones: string | null;
};

type FacturaItem = {
  id_factura: number;
  id_pedido: number;
  fecha_emision: string;
  monto_total: number;
  ruta_archivo_digital: string | null;
};

type SolicitudReposicionItem = {
  id_solicitud: number;
  id_producto: number | null;
  id_proveedor: number | null;
  cantidad_solicitada: number;
  fecha_solicitud: string;
  estado_solicitud: string | null;
};

type SeguimientoPostventaItem = {
  id_seguimiento: number;
  id_pedido: number;
  fecha_contacto: string | null;
  nivel_satisfaccion: number | null;
  sugerencias: string | null;
  reclamos: string | null;
};

type DetallePedidoItem = {
  id_detalle: number;
  id_pedido: number | null;
  id_producto: number | null;
  cantidad: number;
  precio_total: number;
};

@Injectable({
  providedIn: 'root',
})
export class SupabaseAuthService {
  private readonly client: SupabaseClient = createClient(
    supabaseConfig.url,
    supabaseConfig.anonKey
  );

  async signIn(email: string, password: string): Promise<{ user: User | null; error: AuthError | null }> {
    const { data, error } = await this.client.auth.signInWithPassword({ email, password });
    return {
      user: data.user,
      error,
    };
  }

  async signUp(email: string, password: string): Promise<{ user: User | null; error: AuthError | null }> {
    const { data, error } = await this.client.auth.signUp({ email, password });
    return {
      user: data.user,
      error,
    };
  }

  async registerClient(payload: RegisterClientPayload): Promise<{ error: AuthError | PostgrestError | null }> {
    const { data: authData, error: authError } = await this.client.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          rol: 'cliente',
        },
      },
    });

    if (authError) {
      return { error: authError };
    }

    const userId = authData.user?.id;
    if (!userId) {
      return {
        error: {
          message: 'No se pudo obtener el ID del usuario creado en Supabase Auth.',
          name: 'AuthError',
          status: 400,
        } as AuthError,
      };
    }

    const { error: insertError } = await this.client.from('clientes').insert({
      nombre_completo: payload.nombreCompleto,
      direccion: payload.direccion,
      zona_geografica: payload.zonaGeografica,
      telefono: payload.telefono,
      email: payload.email,
      user_id: userId,
      estado_financiero: true,
    });

    return { error: insertError };
  }

  async createEmpleado(
    payload: CreateEmpleadoPayload
  ): Promise<{ userId: string | null; error: AuthError | PostgrestError | null }> {
    const previousSession = await this.getSession();

    try {
      const { data: authData, error: authError } = await this.client.auth.signUp({
        email: payload.email,
        password: payload.password,
        options: {
          data: {
            rol: payload.rol,
          },
        },
      });

      if (authError) {
        return {
          userId: null,
          error: authError,
        };
      }

      const userId = authData.user?.id;
      if (!userId) {
        return {
          userId: null,
          error: {
            message: 'No se pudo obtener el user_id desde Supabase Auth.',
            name: 'AuthError',
            status: 400,
          } as AuthError,
        };
      }

      const { data, error } = await this.client
        .from('empleados')
        .insert({
          nombre_completo: payload.nombreCompleto,
          email: payload.email,
          user_id: userId,
          rol: payload.rol,
          zona_geografica: payload.zonaGeografica,
          disponibilidad: true,
        })
        .select('user_id')
        .single();

      return {
        userId: (data as { user_id?: string } | null)?.user_id ?? null,
        error,
      };
    } finally {
      await this.restorePreviousSession(previousSession);
    }
  }

  async getEmpleados(): Promise<{ data: EmpleadoListItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('empleados')
      .select('nombre_completo, email, rol, zona_geografica, disponibilidad, user_id')
      .order('nombre_completo', { ascending: true });

    return {
      data: (data as EmpleadoListItem[] | null) ?? [],
      error,
    };
  }

  async getClientes(): Promise<{ data: ClienteListItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('clientes')
      .select('nombre_completo, email, direccion, zona_geografica, telefono, estado_financiero')
      .order('nombre_completo', { ascending: true });

    return {
      data: (data as ClienteListItem[] | null) ?? [],
      error,
    };
  }

  async getOrdenesInstalacion(): Promise<{ data: OrdenInstalacionItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('ordenes_instalacion')
      .select('id_orden, fecha_programada, estado_instalacion, id_pedido, id_tecnico')
      .order('id_orden', { ascending: true });

    return {
      data: (data as OrdenInstalacionItem[] | null) ?? [],
      error,
    };
  }

  async getProductosServicios(): Promise<{ data: ProductoServicioItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('productos_servicios')
      .select('id_producto, nombre_producto, tipo, precio_unitario, stock_actual, stock_minimo, id_proveedor')
      .order('id_producto', { ascending: true });

    return {
      data: (data as ProductoServicioItem[] | null) ?? [],
      error,
    };
  }

  async getPedidos(): Promise<{ data: PedidoItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('pedidos')
      .select(
        'id_pedido, id_cliente, id_empleado_ventas, fecha_solicitud, validacion_tecnica, validacion_financiera, estado_pedido'
      )
      .order('id_pedido', { ascending: true });

    return {
      data: (data as PedidoItem[] | null) ?? [],
      error,
    };
  }

  async getProveedores(): Promise<{ data: ProveedorItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('proveedores')
      .select('id_proveedor, nombre_empresa, contacto_principal, email')
      .order('id_proveedor', { ascending: true });

    return {
      data: (data as ProveedorItem[] | null) ?? [],
      error,
    };
  }

  async getReportesTrabajo(): Promise<{ data: ReporteTrabajoItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('reportes_trabajo')
      .select('id_reporte, id_orden, fecha_ejecucion, firma_cliente, observaciones')
      .order('id_reporte', { ascending: true });

    return {
      data: (data as ReporteTrabajoItem[] | null) ?? [],
      error,
    };
  }

  async getFacturas(): Promise<{ data: FacturaItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('facturas')
      .select('id_factura, id_pedido, fecha_emision, monto_total, ruta_archivo_digital')
      .order('id_factura', { ascending: true });

    return {
      data: (data as FacturaItem[] | null) ?? [],
      error,
    };
  }

  async getSolicitudesReposicion(): Promise<{ data: SolicitudReposicionItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('solicitudes_reposicion')
      .select('id_solicitud, id_producto, id_proveedor, cantidad_solicitada, fecha_solicitud, estado_solicitud')
      .order('id_solicitud', { ascending: true });

    return {
      data: (data as SolicitudReposicionItem[] | null) ?? [],
      error,
    };
  }

  async getSeguimientoPostventa(): Promise<{ data: SeguimientoPostventaItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('seguimiento_postventa')
      .select('id_seguimiento, id_pedido, fecha_contacto, nivel_satisfaccion, sugerencias, reclamos')
      .order('id_seguimiento', { ascending: true });

    return {
      data: (data as SeguimientoPostventaItem[] | null) ?? [],
      error,
    };
  }

  async getDetallePedidos(): Promise<{ data: DetallePedidoItem[]; error: PostgrestError | null }> {
    const { data, error } = await this.client
      .from('detalle_pedidos')
      .select('id_detalle, id_pedido, id_producto, cantidad, precio_total')
      .order('id_detalle', { ascending: true });

    return {
      data: (data as DetallePedidoItem[] | null) ?? [],
      error,
    };
  }

  async resetPassword(email: string): Promise<AuthError | null> {
    const { error } = await this.client.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/login`,
    });
    return error;
  }

  async signOut(): Promise<AuthError | null> {
    const { error } = await this.client.auth.signOut();
    return error;
  }

  async getSession(): Promise<Session | null> {
    const { data } = await this.client.auth.getSession();
    return data.session;
  }

  async isCurrentUserAdmin(): Promise<boolean> {
    const session = await this.getSession();
    const currentUserId = session?.user?.id;

    if (!currentUserId) {
      return false;
    }

    const metadataRole = String(session?.user?.user_metadata?.['rol'] ?? '')
      .trim()
      .toLowerCase();
    if (metadataRole) {
      return metadataRole === 'administrador' || metadataRole === 'admin';
    }

    const { data, error } = await this.client
      .from('empleados')
      .select('rol')
      .eq('user_id', currentUserId)
      .single();

    if (error || !data) {
      return false;
    }

    const rol = (data as { rol?: string }).rol ?? '';
    const normalizedRole = rol.trim().toLowerCase();
    return normalizedRole === 'administrador' || normalizedRole === 'admin';
  }

  private async restorePreviousSession(previousSession: Session | null): Promise<void> {
    if (!previousSession?.access_token || !previousSession?.refresh_token) {
      return;
    }

    await this.client.auth.setSession({
      access_token: previousSession.access_token,
      refresh_token: previousSession.refresh_token,
    });
  }
}
