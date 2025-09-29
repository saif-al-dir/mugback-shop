import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSalePriceToProducts1759008523445 implements MigrationInterface {
    name = 'AddSalePriceToProducts1759008523445'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`product\` ADD \`salePrice\` decimal(10,2) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`product\` DROP COLUMN \`salePrice\``);
    }

}
