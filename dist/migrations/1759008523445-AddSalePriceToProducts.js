"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddSalePriceToProducts1759008523445 = void 0;
class AddSalePriceToProducts1759008523445 {
    name = 'AddSalePriceToProducts1759008523445';
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE \`product\` ADD \`salePrice\` decimal(10,2) NULL`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE \`product\` DROP COLUMN \`salePrice\``);
    }
}
exports.AddSalePriceToProducts1759008523445 = AddSalePriceToProducts1759008523445;
//# sourceMappingURL=1759008523445-AddSalePriceToProducts.js.map