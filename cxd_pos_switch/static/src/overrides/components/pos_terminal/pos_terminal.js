import { Dialog } from "@web/core/dialog/dialog";
import { usePos } from "@point_of_sale/app/hooks/pos_hook";
import { useService } from "@web/core/utils/hooks";
import { Component, useState, useRef } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";

export class PosTerminalSwitch extends Component {
    static template = "cxd_pos_switch.PosTerminalSwitch";
    static components = { Dialog };
    static props = {
        title: { type: String, optional: true },
        posConfig: { type: Array, optional: true },
        getPayload: Function,
        close: Function,
    };

    static defaultProps = {
        title: _t("Pos Terminal"),
    };

    setup() {
        this.pos = usePos();
        this.orm = useService("orm");
        this.action = useService("action");
        this.state = useState({
            filteredConfigs: this.props.posConfig || [],
        });
        this.searchInput = useRef("searchInput");
    }

    onSearch() {
        const term = this.searchInput.el.value.toLowerCase();
        if (!term) {
            this.state.filteredConfigs = this.props.posConfig;
        } else {
            this.state.filteredConfigs = this.props.posConfig.filter((config) =>
                config.name.toLowerCase().includes(term)
            );
        }
    }

    async onClickSwitch(posConfigId) {
        var res = await this.orm.call("pos.config", "open_ui", [posConfigId]);
        window.location = res ? res.url : window.location
    }
}
