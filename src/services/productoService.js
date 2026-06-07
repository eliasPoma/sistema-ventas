import productoAxios from "../api/producto_api";

export const productoService = {
    getProductos: async () => {
        try {
            const response = await productoAxios.get('/list');
            return response.data;
        } catch (error) {
            console.error('Error del servicio de listar productos:', error);
            throw error;
        }
    }
};