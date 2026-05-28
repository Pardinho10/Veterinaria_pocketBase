import os
from backend.config.pb_config import PocketBaseConfig
from pocketbase import PocketBase
from pocketbase.client import ClientResponseError

def probar_configuracion_local():
    print("=== PROBANDO CONFIGURACIÓN LOCAL ===")
    print(f"URL PocketBase: {PocketBaseConfig.PB_URL}")
    print(f"Email Admin: {PocketBaseConfig.PB_ADMIN_EMAIL}")

    colecciones = PocketBaseConfig.get_collections()
    for nombre, valor in colecciones.items():
        print(f" - {nombre}: {valor}")

    try:
        PocketBaseConfig.validar_config()
        print("\n✅ Configuración local válida!")
    except ValueError as e:
        print(f"\n❌ Error local: {e}")
        return

def probar_conexion_real():
    print("\n=== PROBANDO CONEXIÓN HTTP A POCKETBASE ===")
    pb = PocketBase(PocketBaseConfig.PB_URL)

    try:
        # Login
        admin = pb.admins.auth_with_password(
            PocketBaseConfig.PB_ADMIN_EMAIL, 
            PocketBaseConfig.PB_ADMIN_PASSWORD)
        
        print("✅ Autenticación OK")
        print(f" Admin Id: {admin.record['id']}") 
        print(f" Token (Truncado): {admin.token[:20]}")

        # 2. Listar colecciones del servidor
        # cols = pb.collections.get_full_list()
        # cols = pb.collections.get_list(1, 50)
        # print(f"\n✅ Colecciones remotas ({len(cols)}):")
        # for c in cols:
        #     print(f"   - {c.name}  (id={c.id}, schema={len(c.schema)} campos)")

        # 4 Accedemos a una coleccion especifica
        
        colecciones_locales = PocketBaseConfig.get_collections()

        for alias, nombre_en_pb in colecciones_locales.items():
            try:
                datos = pb.collection(nombre_en_pb).get_list(1,10)
                print(f" {nombre_en_pb:<15} | OK (Registros: {datos.total_items}) ")
            except ClientResponseError as e:
                # Si PocketBase responde con error (ej. 404 No encontrada)
                if e.status == 404:
                    print(f"❌ {nombre_en_pb:<15} | ERROR: Colección no encontrada en el servidor (404).")
                elif e.status == 403:
                    print(f"❌ {nombre_en_pb:<15} | ERROR: Sin permisos de acceso (403).")
                else:
                    print(f"❌ {nombre_en_pb:<15} | ERROR HTTP {e.status}: {e.message}")
            
            except Exception as e:
                # Cualquier otro error (red, timeout, etc.)
                print(f"❌ {nombre_en_pb:<15} | ERROR INESPERADO: {e}")


        # 3. (Opcional) Hacer un ping simple
        health = pb.health.check()
        print(f"\n✅ Health-check: {health}")
    
    except ClientResponseError as e:
        print(f"\n❌ Error: {str(e)}")
        # print(f"\n❌ Error HTTP {e.status}: {e.message}")
    except Exception as e:
        print(f"\n❌ Error inesperado: {e}")


if __name__ == "__main__":
    probar_configuracion_local()
    probar_conexion_real()