const { observarCategorias } = require("./categorias");
import { call } from "redux-saga/effects";
import categoriasService from "services/categorias";

describe("Testando categorias saga", () => {
  describe("workers", () => {
    test("Deve executar categoriasService.buscar)", () => {
      const funcaoGeradora = observarCategorias();
      const funcaoEsperada = call(categoriasService.buscar);

      funcaoGeradora.next()

      const funcaoExecutada = funcaoGeradora.next(); //delay

      expect(funcaoExecutada.value).toEqual(funcaoEsperada);
    });
  });
});
