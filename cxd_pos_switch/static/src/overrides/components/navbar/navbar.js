import { Navbar } from "@point_of_sale/app/components/navbar/navbar";
import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { _t } from "@web/core/l10n/translation";
import { PosTerminalSwitch } from "@cxd_pos_switch/overrides/components/pos_terminal/pos_terminal";

patch(Navbar.prototype, {
    setup() {
        super.setup()
        this.action = useService("action");
        this.orm = this.env.services.orm;
    },

    async switchTerminal() {
        const posConfig = await this.orm.call("pos.config", "search_read", [[], [],]);
        this.dialog.add(PosTerminalSwitch, {
            posConfig: posConfig,
            getPayload: () => resolve(),
        });
    },

});