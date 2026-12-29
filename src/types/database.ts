export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13"
  }
  public: {
    Tables: {
      automatizaciones: {
        Row: {
          activa: boolean
          codigo: string
          created_at: string
          descripcion: string
          id: string
          mensaje: string
          nombre: string
          orden: number
          texto_antes: string
          texto_despues: string
          valor: number
        }
        Insert: {
          activa?: boolean
          codigo: string
          created_at?: string
          descripcion: string
          id?: string
          mensaje: string
          nombre: string
          orden: number
          texto_antes: string
          texto_despues: string
          valor: number
        }
        Update: {
          activa?: boolean
          codigo?: string
          created_at?: string
          descripcion?: string
          id?: string
          mensaje?: string
          nombre?: string
          orden?: number
          texto_antes?: string
          texto_despues?: string
          valor?: number
        }
        Relationships: []
      }
      bloqueos: {
        Row: {
          created_at: string
          estilista_id: string
          fin: string
          id: string
          inicio: string
          tipo: string
        }
        Insert: {
          created_at?: string
          estilista_id: string
          fin: string
          id?: string
          inicio: string
          tipo: string
        }
        Update: {
          created_at?: string
          estilista_id?: string
          fin?: string
          id?: string
          inicio?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "bloqueos_estilista_id_fkey"
            columns: ["estilista_id"]
            referencedRelation: "estilistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bloqueos_tipo_fkey"
            columns: ["tipo"]
            referencedRelation: "tipos_bloqueo"
            referencedColumns: ["nombre"]
          },
        ]
      }
      bonos: {
        Row: {
          clienta_id: string | null
          codigo: string
          color: string
          compra: string
          created_at: string
          id: string
          mensaje: string
          origen: string
          para: string
          redimido_en: string | null
          servicio_id: string | null
          tipo: string
          valor: number
          vence: string
        }
        Insert: {
          clienta_id?: string | null
          codigo: string
          color: string
          compra: string
          created_at?: string
          id?: string
          mensaje?: string
          origen?: string
          para: string
          redimido_en?: string | null
          servicio_id?: string | null
          tipo: string
          valor: number
          vence: string
        }
        Update: {
          clienta_id?: string | null
          codigo?: string
          color?: string
          compra?: string
          created_at?: string
          id?: string
          mensaje?: string
          origen?: string
          para?: string
          redimido_en?: string | null
          servicio_id?: string | null
          tipo?: string
          valor?: number
          vence?: string
        }
        Relationships: [
          {
            foreignKeyName: "bonos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bonos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bonos_servicio_id_fkey"
            columns: ["servicio_id"]
            referencedRelation: "servicios"
            referencedColumns: ["id"]
          },
        ]
      }
      caja_movimientos: {
        Row: {
          caja_id: string
          concepto: string
          created_at: string
          id: string
          metodo_pago: string
          tipo: string
          valor: number
          venta_id: string | null
        }
        Insert: {
          caja_id: string
          concepto: string
          created_at?: string
          id?: string
          metodo_pago: string
          tipo: string
          valor: number
          venta_id?: string | null
        }
        Update: {
          caja_id?: string
          concepto?: string
          created_at?: string
          id?: string
          metodo_pago?: string
          tipo?: string
          valor?: number
          venta_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "caja_movimientos_caja_id_fkey"
            columns: ["caja_id"]
            referencedRelation: "cajas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "caja_movimientos_metodo_pago_fkey"
            columns: ["metodo_pago"]
            referencedRelation: "metodos_pago"
            referencedColumns: ["codigo"]
          },
          {
            foreignKeyName: "caja_movimientos_venta_id_fkey"
            columns: ["venta_id"]
            referencedRelation: "ventas"
            referencedColumns: ["id"]
          },
        ]
      }
      cajas: {
        Row: {
          abierta_por: string
          base: number
          cerrada_en: string | null
          cerrada_por: string | null
          contado: number | null
          created_at: string
          diferencia: number | null
          esperado: number | null
          id: string
        }
        Insert: {
          abierta_por: string
          base: number
          cerrada_en?: string | null
          cerrada_por?: string | null
          contado?: number | null
          created_at?: string
          diferencia?: never
          esperado?: number | null
          id?: string
        }
        Update: {
          abierta_por?: string
          base?: number
          cerrada_en?: string | null
          cerrada_por?: string | null
          contado?: number | null
          created_at?: string
          diferencia?: never
          esperado?: number | null
          id?: string
        }
        Relationships: []
      }
      canjes: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          nombre: string
          puntos: number
          servicio_id: string | null
        }
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre: string
          puntos: number
          servicio_id?: string | null
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre?: string
          puntos?: number
          servicio_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "canjes_servicio_id_fkey"
            columns: ["servicio_id"]
            referencedRelation: "servicios"
            referencedColumns: ["id"]
          },
        ]
      }
      categorias: {
        Row: {
          codigo: string
          created_at: string
          es_especialidad: boolean
          id: string
          nombre: string
          orden: number
        }
        Insert: {
          codigo: string
          created_at?: string
          es_especialidad?: boolean
          id?: string
          nombre: string
          orden: number
        }
        Update: {
          codigo?: string
          created_at?: string
          es_especialidad?: boolean
          id?: string
          nombre?: string
          orden?: number
        }
        Relationships: []
      }
      citas: {
        Row: {
          clienta_id: string
          created_at: string
          descuento_pct: number
          estado: string
          estilista_id: string
          fin: string
          id: string
          inicio: string
          origen: string
          servicio_id: string
        }
        Insert: {
          clienta_id: string
          created_at?: string
          descuento_pct?: number
          estado?: string
          estilista_id: string
          fin: string
          id?: string
          inicio: string
          origen?: string
          servicio_id: string
        }
        Update: {
          clienta_id?: string
          created_at?: string
          descuento_pct?: number
          estado?: string
          estilista_id?: string
          fin?: string
          id?: string
          inicio?: string
          origen?: string
          servicio_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "citas_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "citas_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "citas_estilista_id_fkey"
            columns: ["estilista_id"]
            referencedRelation: "estilistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "citas_servicio_id_fkey"
            columns: ["servicio_id"]
            referencedRelation: "servicios"
            referencedColumns: ["id"]
          },
        ]
      }
      clientas: {
        Row: {
          acepta_datos_en: string
          alergias: string | null
          cafe: string | null
          celular: string
          codigo_referido: string
          correo: string | null
          created_at: string
          cumple_dia: number | null
          cumple_mes: number | null
          hobbies: string | null
          id: string
          musica: string | null
          nombre: string
          origen: string | null
          referida_por: string | null
          ultima_nota: string | null
        }
        Insert: {
          acepta_datos_en?: string
          alergias?: string | null
          cafe?: string | null
          celular: string
          codigo_referido?: string
          correo?: string | null
          created_at?: string
          cumple_dia?: number | null
          cumple_mes?: number | null
          hobbies?: string | null
          id?: string
          musica?: string | null
          nombre: string
          origen?: string | null
          referida_por?: string | null
          ultima_nota?: string | null
        }
        Update: {
          acepta_datos_en?: string
          alergias?: string | null
          cafe?: string | null
          celular?: string
          codigo_referido?: string
          correo?: string | null
          created_at?: string
          cumple_dia?: number | null
          cumple_mes?: number | null
          hobbies?: string | null
          id?: string
          musica?: string | null
          nombre?: string
          origen?: string | null
          referida_por?: string | null
          ultima_nota?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clientas_origen_fkey"
            columns: ["origen"]
            referencedRelation: "origenes"
            referencedColumns: ["nombre"]
          },
          {
            foreignKeyName: "clientas_referida_por_fkey"
            columns: ["referida_por"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clientas_referida_por_fkey"
            columns: ["referida_por"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
        ]
      }
      compras: {
        Row: {
          created_at: string
          factura: string
          fecha: string
          id: string
          metodo_pago: string | null
          pagada_en: string | null
          proveedor_id: string
          valor: number
          vence: string | null
        }
        Insert: {
          created_at?: string
          factura: string
          fecha?: string
          id?: string
          metodo_pago?: string | null
          pagada_en?: string | null
          proveedor_id: string
          valor: number
          vence?: string | null
        }
        Update: {
          created_at?: string
          factura?: string
          fecha?: string
          id?: string
          metodo_pago?: string | null
          pagada_en?: string | null
          proveedor_id?: string
          valor?: number
          vence?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compras_metodo_pago_fkey"
            columns: ["metodo_pago"]
            referencedRelation: "metodos_pago"
            referencedColumns: ["codigo"]
          },
          {
            foreignKeyName: "compras_proveedor_id_fkey"
            columns: ["proveedor_id"]
            referencedRelation: "proveedores"
            referencedColumns: ["id"]
          },
        ]
      }
      encuestas: {
        Row: {
          calificacion: number | null
          clienta_id: string
          comentario: string | null
          created_at: string
          id: string
          respondida_en: string | null
          token: string
          venta_id: string
        }
        Insert: {
          calificacion?: number | null
          clienta_id: string
          comentario?: string | null
          created_at?: string
          id?: string
          respondida_en?: string | null
          token?: string
          venta_id: string
        }
        Update: {
          calificacion?: number | null
          clienta_id?: string
          comentario?: string | null
          created_at?: string
          id?: string
          respondida_en?: string | null
          token?: string
          venta_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "encuestas_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encuestas_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encuestas_venta_id_fkey"
            columns: ["venta_id"]
            referencedRelation: "ventas"
            referencedColumns: ["id"]
          },
        ]
      }
      estilista_servicios: {
        Row: {
          created_at: string
          estilista_id: string
          id: string
          servicio_id: string
        }
        Insert: {
          created_at?: string
          estilista_id: string
          id?: string
          servicio_id: string
        }
        Update: {
          created_at?: string
          estilista_id?: string
          id?: string
          servicio_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "estilista_servicios_estilista_id_fkey"
            columns: ["estilista_id"]
            referencedRelation: "estilistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "estilista_servicios_servicio_id_fkey"
            columns: ["servicio_id"]
            referencedRelation: "servicios"
            referencedColumns: ["id"]
          },
        ]
      }
      estilistas: {
        Row: {
          activa: boolean
          celular: string | null
          comision_pct: number
          created_at: string
          dias: number[]
          entra_min: number
          id: string
          nombre: string
          sale_min: number
        }
        Insert: {
          activa?: boolean
          celular?: string | null
          comision_pct?: number
          created_at?: string
          dias?: number[]
          entra_min?: number
          id?: string
          nombre: string
          sale_min?: number
        }
        Update: {
          activa?: boolean
          celular?: string | null
          comision_pct?: number
          created_at?: string
          dias?: number[]
          entra_min?: number
          id?: string
          nombre?: string
          sale_min?: number
        }
        Relationships: []
      }
      mensajes: {
        Row: {
          cita_id: string | null
          clienta_id: string
          created_at: string
          enviado_en: string | null
          estado: string
          id: string
          programado_para: string
          ruta: string | null
          texto: string
          tipo: string
        }
        Insert: {
          cita_id?: string | null
          clienta_id: string
          created_at?: string
          enviado_en?: string | null
          estado?: string
          id?: string
          programado_para?: string
          ruta?: string | null
          texto: string
          tipo: string
        }
        Update: {
          cita_id?: string | null
          clienta_id?: string
          created_at?: string
          enviado_en?: string | null
          estado?: string
          id?: string
          programado_para?: string
          ruta?: string | null
          texto?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "mensajes_cita_id_fkey"
            columns: ["cita_id"]
            referencedRelation: "citas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensajes_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensajes_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensajes_tipo_fkey"
            columns: ["tipo"]
            referencedRelation: "automatizaciones"
            referencedColumns: ["codigo"]
          },
        ]
      }
      metodos_pago: {
        Row: {
          activo: boolean
          codigo: string
          created_at: string
          cuenta_ingreso: boolean
          es_efectivo: boolean
          id: string
          nombre: string
          orden: number
        }
        Insert: {
          activo?: boolean
          codigo: string
          created_at?: string
          cuenta_ingreso?: boolean
          es_efectivo?: boolean
          id?: string
          nombre: string
          orden: number
        }
        Update: {
          activo?: boolean
          codigo?: string
          created_at?: string
          cuenta_ingreso?: boolean
          es_efectivo?: boolean
          id?: string
          nombre?: string
          orden?: number
        }
        Relationships: []
      }
      modulos: {
        Row: {
          codigo: string
          created_at: string
          en_barra_movil: boolean
          id: string
          nombre: string
          orden: number
          ruta: string
          solo_admin: boolean
        }
        Insert: {
          codigo: string
          created_at?: string
          en_barra_movil?: boolean
          id?: string
          nombre: string
          orden: number
          ruta: string
          solo_admin?: boolean
        }
        Update: {
          codigo?: string
          created_at?: string
          en_barra_movil?: boolean
          id?: string
          nombre?: string
          orden?: number
          ruta?: string
          solo_admin?: boolean
        }
        Relationships: []
      }
      movimientos_puntos: {
        Row: {
          clienta_id: string
          created_at: string
          detalle: string
          id: string
          puntos: number
          tipo: string
          venta_id: string | null
        }
        Insert: {
          clienta_id: string
          created_at?: string
          detalle: string
          id?: string
          puntos: number
          tipo: string
          venta_id?: string | null
        }
        Update: {
          clienta_id?: string
          created_at?: string
          detalle?: string
          id?: string
          puntos?: number
          tipo?: string
          venta_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "movimientos_puntos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movimientos_puntos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "movimientos_puntos_venta_id_fkey"
            columns: ["venta_id"]
            referencedRelation: "ventas"
            referencedColumns: ["id"]
          },
        ]
      }
      movimientos_stock: {
        Row: {
          cantidad: number
          created_at: string
          id: string
          motivo: string
          producto_id: string
          usuario_id: string | null
        }
        Insert: {
          cantidad: number
          created_at?: string
          id?: string
          motivo: string
          producto_id: string
          usuario_id?: string | null
        }
        Update: {
          cantidad?: number
          created_at?: string
          id?: string
          motivo?: string
          producto_id?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "movimientos_stock_producto_id_fkey"
            columns: ["producto_id"]
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
        ]
      }
      negocio: {
        Row: {
          abre_min: number
          base_caja: number
          bono_referidora: number
          cierra_min: number
          created_at: string
          descuento_referida_pct: number
          dias_agenda_publica: number
          dias_atencion: number[]
          dias_perdida: number
          dias_riesgo: number
          direccion: string
          eslogan: string
          id: string
          intervalo_min: number
          meses_vencen_puntos: number
          nombre: string
          puntos_por_mil: number
          total_vip: number
          unico: boolean
          url_resena: string | null
          visitas_nueva: number
        }
        Insert: {
          abre_min?: number
          base_caja?: number
          bono_referidora?: number
          cierra_min?: number
          created_at?: string
          descuento_referida_pct?: number
          dias_agenda_publica?: number
          dias_atencion?: number[]
          dias_perdida?: number
          dias_riesgo?: number
          direccion?: string
          eslogan?: string
          id?: string
          intervalo_min?: number
          meses_vencen_puntos?: number
          nombre: string
          puntos_por_mil?: number
          total_vip?: number
          unico?: boolean
          url_resena?: string | null
          visitas_nueva?: number
        }
        Update: {
          abre_min?: number
          base_caja?: number
          bono_referidora?: number
          cierra_min?: number
          created_at?: string
          descuento_referida_pct?: number
          dias_agenda_publica?: number
          dias_atencion?: number[]
          dias_perdida?: number
          dias_riesgo?: number
          direccion?: string
          eslogan?: string
          id?: string
          intervalo_min?: number
          meses_vencen_puntos?: number
          nombre?: string
          puntos_por_mil?: number
          total_vip?: number
          unico?: boolean
          url_resena?: string | null
          visitas_nueva?: number
        }
        Relationships: []
      }
      niveles: {
        Row: {
          beneficio: string
          color: string
          created_at: string
          id: string
          minimo_anual: number
          multiplicador: number
          nombre: string
        }
        Insert: {
          beneficio?: string
          color: string
          created_at?: string
          id?: string
          minimo_anual: number
          multiplicador?: number
          nombre: string
        }
        Update: {
          beneficio?: string
          color?: string
          created_at?: string
          id?: string
          minimo_anual?: number
          multiplicador?: number
          nombre?: string
        }
        Relationships: []
      }
      origenes: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          nombre: string
          orden: number
        }
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre: string
          orden: number
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
        }
        Relationships: []
      }
      paquetes: {
        Row: {
          activo: boolean
          created_at: string
          descripcion: string
          id: string
          nombre: string
          precio: number
          tipo: string
          valor_normal: number | null
          vigencia_dias: number
        }
        Insert: {
          activo?: boolean
          created_at?: string
          descripcion?: string
          id?: string
          nombre: string
          precio: number
          tipo: string
          valor_normal?: number | null
          vigencia_dias?: number
        }
        Update: {
          activo?: boolean
          created_at?: string
          descripcion?: string
          id?: string
          nombre?: string
          precio?: number
          tipo?: string
          valor_normal?: number | null
          vigencia_dias?: number
        }
        Relationships: []
      }
      paquetes_vendidos: {
        Row: {
          clienta_id: string
          created_at: string
          id: string
          paquete_id: string
          vence: string
          venta_id: string
        }
        Insert: {
          clienta_id: string
          created_at?: string
          id?: string
          paquete_id: string
          vence: string
          venta_id: string
        }
        Update: {
          clienta_id?: string
          created_at?: string
          id?: string
          paquete_id?: string
          vence?: string
          venta_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "paquetes_vendidos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paquetes_vendidos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paquetes_vendidos_paquete_id_fkey"
            columns: ["paquete_id"]
            referencedRelation: "paquetes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paquetes_vendidos_venta_id_fkey"
            columns: ["venta_id"]
            referencedRelation: "ventas"
            referencedColumns: ["id"]
          },
        ]
      }
      perfil_modulos: {
        Row: {
          created_at: string
          id: string
          modulo: string
          perfil_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          modulo: string
          perfil_id: string
        }
        Update: {
          created_at?: string
          id?: string
          modulo?: string
          perfil_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "perfil_modulos_modulo_fkey"
            columns: ["modulo"]
            referencedRelation: "modulos"
            referencedColumns: ["codigo"]
          },
          {
            foreignKeyName: "perfil_modulos_perfil_id_fkey"
            columns: ["perfil_id"]
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      perfiles: {
        Row: {
          activo: boolean
          correo: string
          created_at: string
          estilista_id: string | null
          id: string
          nombre: string
          rol: string
          ultimo_acceso: string | null
        }
        Insert: {
          activo?: boolean
          correo: string
          created_at?: string
          estilista_id?: string | null
          id: string
          nombre: string
          rol: string
          ultimo_acceso?: string | null
        }
        Update: {
          activo?: boolean
          correo?: string
          created_at?: string
          estilista_id?: string | null
          id?: string
          nombre?: string
          rol?: string
          ultimo_acceso?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "perfiles_estilista_id_fkey"
            columns: ["estilista_id"]
            referencedRelation: "estilistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "perfiles_rol_fkey"
            columns: ["rol"]
            referencedRelation: "roles"
            referencedColumns: ["codigo"]
          },
        ]
      }
      plantillas_bono: {
        Row: {
          color: string
          created_at: string
          descripcion: string
          id: string
          mensaje: string
          nombre: string
          orden: number
          predeterminada: boolean
        }
        Insert: {
          color: string
          created_at?: string
          descripcion?: string
          id?: string
          mensaje?: string
          nombre: string
          orden?: number
          predeterminada?: boolean
        }
        Update: {
          color?: string
          created_at?: string
          descripcion?: string
          id?: string
          mensaje?: string
          nombre?: string
          orden?: number
          predeterminada?: boolean
        }
        Relationships: []
      }
      productos: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          nombre: string
          para_venta: boolean
          precio: number | null
          proveedor_id: string | null
          stock: number
          stock_minimo: number
          unidad: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre: string
          para_venta?: boolean
          precio?: number | null
          proveedor_id?: string | null
          stock?: number
          stock_minimo?: number
          unidad?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre?: string
          para_venta?: boolean
          precio?: number | null
          proveedor_id?: string | null
          stock?: number
          stock_minimo?: number
          unidad?: string
        }
        Relationships: [
          {
            foreignKeyName: "productos_proveedor_id_fkey"
            columns: ["proveedor_id"]
            referencedRelation: "proveedores"
            referencedColumns: ["id"]
          },
        ]
      }
      proveedores: {
        Row: {
          activo: boolean
          celular: string | null
          contacto: string | null
          created_at: string
          id: string
          nit: string | null
          nombre: string
          productos: string | null
        }
        Insert: {
          activo?: boolean
          celular?: string | null
          contacto?: string | null
          created_at?: string
          id?: string
          nit?: string | null
          nombre: string
          productos?: string | null
        }
        Update: {
          activo?: boolean
          celular?: string | null
          contacto?: string | null
          created_at?: string
          id?: string
          nit?: string | null
          nombre?: string
          productos?: string | null
        }
        Relationships: []
      }
      rol_modulos: {
        Row: {
          created_at: string
          id: string
          modulo: string
          rol: string
        }
        Insert: {
          created_at?: string
          id?: string
          modulo: string
          rol: string
        }
        Update: {
          created_at?: string
          id?: string
          modulo?: string
          rol?: string
        }
        Relationships: [
          {
            foreignKeyName: "rol_modulos_modulo_fkey"
            columns: ["modulo"]
            referencedRelation: "modulos"
            referencedColumns: ["codigo"]
          },
          {
            foreignKeyName: "rol_modulos_rol_fkey"
            columns: ["rol"]
            referencedRelation: "roles"
            referencedColumns: ["codigo"]
          },
        ]
      }
      roles: {
        Row: {
          codigo: string
          created_at: string
          id: string
          nombre: string
          orden: number
        }
        Insert: {
          codigo: string
          created_at?: string
          id?: string
          nombre: string
          orden: number
        }
        Update: {
          codigo?: string
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
        }
        Relationships: []
      }
      servicios: {
        Row: {
          activo: boolean
          categoria: string
          created_at: string
          dias_retoque: number | null
          duracion_min: number
          en_agenda_publica: boolean
          id: string
          nombre: string
          precio: number
          puntos: number | null
        }
        Insert: {
          activo?: boolean
          categoria: string
          created_at?: string
          dias_retoque?: number | null
          duracion_min: number
          en_agenda_publica?: boolean
          id?: string
          nombre: string
          precio: number
          puntos?: number | null
        }
        Update: {
          activo?: boolean
          categoria?: string
          created_at?: string
          dias_retoque?: number | null
          duracion_min?: number
          en_agenda_publica?: boolean
          id?: string
          nombre?: string
          precio?: number
          puntos?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "servicios_categoria_fkey"
            columns: ["categoria"]
            referencedRelation: "categorias"
            referencedColumns: ["codigo"]
          },
        ]
      }
      tipos_bloqueo: {
        Row: {
          created_at: string
          id: string
          nombre: string
          orden: number
        }
        Insert: {
          created_at?: string
          id?: string
          nombre: string
          orden: number
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
        }
        Relationships: []
      }
      venta_items: {
        Row: {
          bono_id: string | null
          cantidad: number
          categoria: string | null
          comision_pct: number
          created_at: string
          descripcion: string
          id: string
          paquete_id: string | null
          producto_id: string | null
          servicio_id: string | null
          total: number
          venta_id: string
        }
        Insert: {
          bono_id?: string | null
          cantidad?: number
          categoria?: string | null
          comision_pct?: number
          created_at?: string
          descripcion: string
          id?: string
          paquete_id?: string | null
          producto_id?: string | null
          servicio_id?: string | null
          total: number
          venta_id: string
        }
        Update: {
          bono_id?: string | null
          cantidad?: number
          categoria?: string | null
          comision_pct?: number
          created_at?: string
          descripcion?: string
          id?: string
          paquete_id?: string | null
          producto_id?: string | null
          servicio_id?: string | null
          total?: number
          venta_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venta_items_bono_id_fkey"
            columns: ["bono_id"]
            referencedRelation: "bonos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venta_items_bono_id_fkey"
            columns: ["bono_id"]
            referencedRelation: "bonos_detalle"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venta_items_categoria_fkey"
            columns: ["categoria"]
            referencedRelation: "categorias"
            referencedColumns: ["codigo"]
          },
          {
            foreignKeyName: "venta_items_paquete_id_fkey"
            columns: ["paquete_id"]
            referencedRelation: "paquetes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venta_items_producto_id_fkey"
            columns: ["producto_id"]
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venta_items_servicio_id_fkey"
            columns: ["servicio_id"]
            referencedRelation: "servicios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "venta_items_venta_id_fkey"
            columns: ["venta_id"]
            referencedRelation: "ventas"
            referencedColumns: ["id"]
          },
        ]
      }
      ventas: {
        Row: {
          cita_id: string | null
          clienta_id: string | null
          created_at: string
          descuento: number
          es_ingreso: boolean
          estilista_id: string | null
          id: string
          metodo_pago: string
          nota: string | null
          puntos: number
          subtotal: number
          tipo: string
          total: number
          usuario_id: string | null
        }
        Insert: {
          cita_id?: string | null
          clienta_id?: string | null
          created_at?: string
          descuento?: number
          es_ingreso: boolean
          estilista_id?: string | null
          id?: string
          metodo_pago: string
          nota?: string | null
          puntos?: number
          subtotal: number
          tipo: string
          total: number
          usuario_id?: string | null
        }
        Update: {
          cita_id?: string | null
          clienta_id?: string | null
          created_at?: string
          descuento?: number
          es_ingreso?: boolean
          estilista_id?: string | null
          id?: string
          metodo_pago?: string
          nota?: string | null
          puntos?: number
          subtotal?: number
          tipo?: string
          total?: number
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ventas_cita_id_fkey"
            columns: ["cita_id"]
            referencedRelation: "citas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ventas_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ventas_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ventas_estilista_id_fkey"
            columns: ["estilista_id"]
            referencedRelation: "estilistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ventas_metodo_pago_fkey"
            columns: ["metodo_pago"]
            referencedRelation: "metodos_pago"
            referencedColumns: ["codigo"]
          },
        ]
      }
    }
    Views: {
      bonos_detalle: {
        Row: {
          clienta_id: string | null
          codigo: string | null
          color: string | null
          compra: string | null
          created_at: string | null
          estado: string | null
          id: string | null
          mensaje: string | null
          origen: string | null
          para: string | null
          redimido_en: string | null
          servicio: string | null
          servicio_id: string | null
          tipo: string | null
          valor: number | null
          vence: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bonos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bonos_clienta_id_fkey"
            columns: ["clienta_id"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bonos_servicio_id_fkey"
            columns: ["servicio_id"]
            referencedRelation: "servicios"
            referencedColumns: ["id"]
          },
        ]
      }
      clientas_resumen: {
        Row: {
          acepta_datos_en: string | null
          alergias: string | null
          cafe: string | null
          celular: string | null
          codigo_referido: string | null
          correo: string | null
          created_at: string | null
          cumple_dia: number | null
          cumple_en_dias: number | null
          cumple_mes: number | null
          dias_sin_venir: number | null
          estilista_favorita_id: string | null
          etiqueta: string | null
          frecuencia_dias: number | null
          hobbies: string | null
          id: string | null
          musica: string | null
          nivel: string | null
          nombre: string | null
          origen: string | null
          puntos: number | null
          referida_por: string | null
          referidas: number | null
          servicio_favorito_id: string | null
          total: number | null
          total_anual: number | null
          ultima_nota: string | null
          ultima_visita: string | null
          visitas: number | null
          visitas_con_favorita: number | null
        }
        Relationships: [
          {
            foreignKeyName: "clientas_origen_fkey"
            columns: ["origen"]
            referencedRelation: "origenes"
            referencedColumns: ["nombre"]
          },
          {
            foreignKeyName: "clientas_referida_por_fkey"
            columns: ["referida_por"]
            referencedRelation: "clientas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clientas_referida_por_fkey"
            columns: ["referida_por"]
            referencedRelation: "clientas_resumen"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      abrir_caja: { Args: { p_base: number }; Returns: string }
      agendar_cita: {
        Args: {
          p_clienta: string
          p_estilista: string
          p_inicio: string
          p_servicio: string
        }
        Returns: string
      }
      ajustar_stock: {
        Args: { p_cantidad: number; p_motivo: string; p_producto: string }
        Returns: number
      }
      automatizaciones_resumen: {
        Args: Record<PropertyKey, never>
        Returns: {
          codigo: string
          enviados: number
          resultado: number
        }[]
      }
      cambiar_estado_cita: {
        Args: { p_cita: string; p_estado: string }
        Returns: undefined
      }
      cambiar_estado_usuario: {
        Args: { p_activo: boolean; p_id: string }
        Returns: undefined
      }
      cambiar_regla_puntos: { Args: { p_puntos: number }; Returns: undefined }
      canjear_puntos: {
        Args: { p_canje: string; p_clienta: string }
        Returns: number
      }
      cerrar_caja: { Args: { p_contado: number }; Returns: Json }
      clientas_conteos: { Args: Record<PropertyKey, never>; Returns: Json }
      desempeno_estilistas: {
        Args: { p_desde: string; p_hasta: string }
        Returns: {
          estilista_id: string
          ingresos: number
          repiten_pct: number
          servicios: number
        }[]
      }
      eliminar_estilista: {
        Args: { p_id: string; p_reasignar?: string }
        Returns: number
      }
      enviar_mensaje: {
        Args: { p_clienta: string; p_tipo: string }
        Returns: Json
      }
      guardar_estilista: {
        Args: {
          p_celular: string
          p_comision: number
          p_dias: number[]
          p_entra: number
          p_id?: string
          p_nombre: string
          p_sale: number
          p_servicios: string[]
        }
        Returns: string
      }
      guardar_usuario: {
        Args: {
          p_estilista?: string
          p_id: string
          p_modulos: string[]
          p_nombre: string
          p_rol: string
        }
        Returns: undefined
      }
      horas_disponibles: {
        Args: { p_estilista?: string; p_fecha: string; p_servicio: string }
        Returns: {
          estilista_id: string
          inicio: string
        }[]
      }
      liquidacion: {
        Args: { p_desde: string; p_hasta: string }
        Returns: {
          a_pagar: number
          estilista_id: string
          ingresos: number
          nombre: string
          servicios: number
        }[]
      }
      marcar_mensaje: {
        Args: { p_estado: string; p_mensaje: string }
        Returns: undefined
      }
      pagar_compra: {
        Args: { p_compra: string; p_metodo: string }
        Returns: undefined
      }
      paquetes_activos: {
        Args: Record<PropertyKey, never>
        Returns: {
          activos: number
          paquete_id: string
          vendidos_mes: number
        }[]
      }
      preparar_mensajes: { Args: Record<PropertyKey, never>; Returns: number }
      publico_agendar: {
        Args: {
          p_acepta: boolean
          p_celular: string
          p_codigo?: string
          p_estilista?: string
          p_inicio: string
          p_nombre: string
          p_servicio: string
        }
        Returns: Json
      }
      publico_codigo_valido: { Args: { p_codigo: string }; Returns: boolean }
      publico_encuesta: { Args: { p_token: string }; Returns: Json }
      publico_estilistas: {
        Args: { p_servicio: string }
        Returns: {
          especialidad: string
          id: string
          nombre: string
        }[]
      }
      publico_horas: {
        Args: { p_estilista?: string; p_fecha: string; p_servicio: string }
        Returns: {
          inicio: string
        }[]
      }
      publico_negocio: { Args: Record<PropertyKey, never>; Returns: Json }
      publico_responder_encuesta: {
        Args: { p_calificacion: number; p_comentario?: string; p_token: string }
        Returns: string
      }
      publico_servicios: {
        Args: Record<PropertyKey, never>
        Returns: {
          duracion_min: number
          id: string
          nombre: string
          precio: number
        }[]
      }
      redimir_bono: { Args: { p_codigo: string }; Returns: string }
      registrar_acceso: { Args: Record<PropertyKey, never>; Returns: undefined }
      registrar_atencion: {
        Args: {
          p_cita: string
          p_codigo_bono?: string
          p_estilista: string
          p_metodo: string
          p_nota?: string
          p_servicios: string[]
        }
        Returns: Json
      }
      registrar_movimiento: {
        Args: {
          p_concepto: string
          p_metodo: string
          p_tipo: string
          p_valor: number
        }
        Returns: undefined
      }
      reporte_bonos: {
        Args: Record<PropertyKey, never>
        Returns: {
          etiqueta: string
          redimidos: number
          vendidos: number
        }[]
      }
      reporte_ingresos: {
        Args: { p_periodo: string }
        Returns: {
          etiqueta: string
          total: number
        }[]
      }
      reporte_servicios: {
        Args: { p_desde: string; p_hasta: string }
        Returns: {
          cantidad: number
          servicio: string
        }[]
      }
      retoques_pendientes: {
        Args: Record<PropertyKey, never>
        Returns: {
          clienta_id: string
          dias: number
          nombre: string
          servicio: string
        }[]
      }
      tasa_retorno: { Args: { p_corte: string }; Returns: number }
      vender_bono: {
        Args: {
          p_color: string
          p_compra: string
          p_mensaje: string
          p_meses: number
          p_metodo: string
          p_para: string
          p_servicio?: string
          p_tipo: string
          p_valor?: number
        }
        Returns: string
      }
      vender_paquete: {
        Args: { p_clienta: string; p_metodo: string; p_paquete: string }
        Returns: Json
      }
      vender_productos: {
        Args: { p_clienta?: string; p_items: Json; p_metodo: string }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
