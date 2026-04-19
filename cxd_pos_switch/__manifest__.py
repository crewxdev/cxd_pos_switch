# -*- coding: utf-8 -*-
# Part of Odoo. See LICENSE file for full copyright and licensing details.

{
    'name' : 'Quick POS Switch',
    'version': '19.0.0.1',
    'category': 'Point of Sale',
    'author':'crewxdev',
    'maintainer':'crewxdev',
    "website": "https://crewxdev.com",
    'images': ['images/banner.png'],
    'depends' : ['point_of_sale'],
    "summary": "A smart Odoo POS addon that lets you instantly switch between terminals from inside the POS screen using a simple popup with search and one-click navigation.",
    "description": """
        Managing multiple POS terminals is now effortless.
        With Instant POS Terminal Switcher, you can switch between any POS terminal directly from the POS screen—no need to return to the home menu or reload sessions.

        The module adds a new “Switch Terminal” option in the hamburger menu. Clicking it opens a popup listing all available terminals with a search bar. Simply click Switch and jump to the selected terminal instantly.

        This addon is perfect for retail chains, multi-counter stores, restaurants, and warehouse POS setups where speed and efficiency matter.
    """,
    'data': [
    ],
    'demo': [
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            'cxd_pos_switch/static/src/overrides/components/navbar/navbar.js',
            'cxd_pos_switch/static/src/overrides/components/pos_terminal/pos_terminal.js',
            'cxd_pos_switch/static/src/overrides/components/navbar/navbar.xml',
            'cxd_pos_switch/static/src/overrides/components/pos_terminal/pos_terminal.xml',
        ],
    },
    'installable': True,
    'application':True,
    'license': 'LGPL-3',
}
