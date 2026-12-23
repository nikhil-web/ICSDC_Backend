import type { Schema, Struct } from '@strapi/strapi';

export interface BlogAuthor extends Struct.ComponentSchema {
  collectionName: 'components_blog_authors';
  info: {
    description: 'A saved blog author, picked from a list in the page builder.';
    displayName: 'Author';
    icon: 'user';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    photo: Schema.Attribute.Media<'images'>;
    role: Schema.Attribute.String;
  };
}

export interface ButtonsButton extends Struct.ComponentSchema {
  collectionName: 'components_buttons_buttons';
  info: {
    displayName: 'button';
  };
  attributes: {
    btnText: Schema.Attribute.String;
    Link: Schema.Attribute.String;
  };
}

export interface ButtonsCtaButton extends Struct.ComponentSchema {
  collectionName: 'components_buttons_cta_buttons';
  info: {
    displayName: 'CTA Button';
  };
  attributes: {
    bgColor: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    link: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    textColor: Schema.Attribute.String;
  };
}

export interface ButtonsWhatsappWidget extends Struct.ComponentSchema {
  collectionName: 'components_buttons_whatsapp_widgets';
  info: {
    description: 'Floating WhatsApp bubble + lead-capture popover configuration';
    displayName: 'WhatsApp Widget';
  };
  attributes: {
    defaultMessage: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<"Hi, I'd like to know more about ICSDC services.">;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    phoneNumber: Schema.Attribute.String & Schema.Attribute.Required;
    popoverSubtitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<"Drop your number and we'll continue on WhatsApp \u2014 we usually reply within minutes.">;
    popoverTitle: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Chat with us on WhatsApp'>;
  };
}

export interface CommonImage extends Struct.ComponentSchema {
  collectionName: 'components_common_images';
  info: {
    displayName: 'image';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface DsCheckRow extends Struct.ComponentSchema {
  collectionName: 'components_ds_check_rows';
  info: {
    description: 'One table row: a feature and whether it is included (tick or cross).';
    displayName: 'Check Row';
    icon: 'check';
  };
  attributes: {
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    included: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface DsChecklistItem extends Struct.ComponentSchema {
  collectionName: 'components_ds_checklist_items';
  info: {
    description: 'Performance checklist item with bold label and description';
    displayName: 'DS Checklist Item';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface DsCloudPlan extends Struct.ComponentSchema {
  collectionName: 'components_ds_cloud_plans';
  info: {
    description: 'Cloud hosting plan with resource specs (vCPU, RAM, Storage, Bandwidth)';
    displayName: 'DS Cloud Plan';
  };
  attributes: {
    bandwidth: Schema.Attribute.String;
    features: Schema.Attribute.JSON;
    isPopular: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    priceNote: Schema.Attribute.String;
    ram: Schema.Attribute.String;
    storage: Schema.Attribute.String;
    vcpu: Schema.Attribute.String;
  };
}

export interface DsCompareRow extends Struct.ComponentSchema {
  collectionName: 'components_ds_compare_rows';
  info: {
    displayName: 'DS Compare Row';
  };
  attributes: {
    feature: Schema.Attribute.String;
    fullyManaged: Schema.Attribute.String;
    selfManaged: Schema.Attribute.String;
  };
}

export interface DsComparisonRow extends Struct.ComponentSchema {
  collectionName: 'components_ds_comparison_rows';
  info: {
    description: 'Single row in the ICSDC vs Others comparison table';
    displayName: 'DS Comparison Row';
  };
  attributes: {
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    icsdc: Schema.Attribute.String;
    icsdcStatus: Schema.Attribute.Enumeration<['check', 'partial', 'cross']>;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    others: Schema.Attribute.String;
    othersStatus: Schema.Attribute.Enumeration<
      ['neutral', 'check', 'partial', 'cross']
    >;
  };
}

export interface DsControlPanel extends Struct.ComponentSchema {
  collectionName: 'components_ds_control_panels';
  info: {
    description: 'Hosting control panel option (cPanel, Plesk, DirectAdmin, etc.)';
    displayName: 'DS Control Panel';
  };
  attributes: {
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface DsCtaBand extends Struct.ComponentSchema {
  collectionName: 'components_ds_cta_bands';
  info: {
    description: 'Call-to-action banner section with title, description, and two CTA link buttons';
    displayName: 'DS CTA Band';
  };
  attributes: {
    ctaPrimary: Schema.Attribute.Component<'ds.cta-link', false>;
    ctaSecondary: Schema.Attribute.Component<'ds.cta-link', false>;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface DsCtaLink extends Struct.ComponentSchema {
  collectionName: 'components_ds_cta_links';
  info: {
    description: 'Call-to-action button with text and link';
    displayName: 'DS CTA Link';
  };
  attributes: {
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface DsFaqEntry extends Struct.ComponentSchema {
  collectionName: 'components_ds_faq_entries';
  info: {
    description: 'FAQ question and answer pair';
    displayName: 'DS FAQ Entry';
  };
  attributes: {
    answer: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsFeatureGroup extends Struct.ComponentSchema {
  collectionName: 'components_ds_feature_groups';
  info: {
    description: 'A titled group of feature points (one text box per point)';
    displayName: 'DS Feature Group';
  };
  attributes: {
    category: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'ds.plan-feature', true>;
    subtitle: Schema.Attribute.String;
  };
}

export interface DsFooterAddress extends Struct.ComponentSchema {
  collectionName: 'components_ds_footer_addresses';
  info: {
    description: 'Footer company address block';
    displayName: 'DS Footer Address';
  };
  attributes: {
    city: Schema.Attribute.String;
    country: Schema.Attribute.String;
    email: Schema.Attribute.Email;
    phone: Schema.Attribute.String;
    street: Schema.Attribute.String;
  };
}

export interface DsFooterLink extends Struct.ComponentSchema {
  collectionName: 'components_ds_footer_links';
  info: {
    description: 'Single footer navigation link';
    displayName: 'DS Footer Link';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsFooterLinkGroup extends Struct.ComponentSchema {
  collectionName: 'components_ds_footer_link_groups';
  info: {
    description: 'Footer column with title and list of links';
    displayName: 'DS Footer Link Group';
  };
  attributes: {
    groupId: Schema.Attribute.String;
    links: Schema.Attribute.Component<'ds.footer-link', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsFooterSection extends Struct.ComponentSchema {
  collectionName: 'components_ds_footer_sections';
  info: {
    description: 'Complete footer with logo, address, socials, link groups, copyright';
    displayName: 'DS Footer Section';
  };
  attributes: {
    address: Schema.Attribute.Component<'ds.footer-address', false>;
    copyrightText: Schema.Attribute.String;
    linkGroups: Schema.Attribute.Component<'ds.footer-link-group', true>;
    logo: Schema.Attribute.String;
    socialLinks: Schema.Attribute.Component<'ds.social-link', true>;
  };
}

export interface DsHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_ds_hero_sections';
  info: {
    description: 'Hero section with eyebrow, title, price, CTA buttons, server rack, and uptime badge';
    displayName: 'DS Hero Section';
  };
  attributes: {
    ctaPrimary: Schema.Attribute.Component<'ds.cta-link', false>;
    ctaSecondary: Schema.Attribute.Component<'ds.cta-link', false>;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    eyebrow: Schema.Attribute.String;
    price: Schema.Attribute.String;
    priceCurrency: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'&#8377;'>;
    priceNote: Schema.Attribute.String;
    priceUnit: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/mo'>;
    serverRack: Schema.Attribute.Component<'ds.server-rack-unit', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    uptimeBadgeSub: Schema.Attribute.String;
    uptimeBadgeText: Schema.Attribute.String;
  };
}

export interface DsHighlightCard extends Struct.ComponentSchema {
  collectionName: 'components_ds_highlight_cards';
  info: {
    description: 'Card with emoji icon, title, and description \u2014 used for privacy/feature highlights';
    displayName: 'DS Highlight Card';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsIconCard extends Struct.ComponentSchema {
  collectionName: 'components_ds_icon_cards';
  info: {
    description: 'Reusable icon + title + description card. Icon is a key name resolved on frontend via ICONS map.';
    displayName: 'DS Icon Card';
  };
  attributes: {
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String;
    link: Schema.Attribute.String;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsLocationPin extends Struct.ComponentSchema {
  collectionName: 'components_ds_location_pins';
  info: {
    description: 'Map pin with label and CSS position as string percentages';
    displayName: 'DS Location Pin';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    place: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<'global::place'>;
  };
}

export interface DsLocationTag extends Struct.ComponentSchema {
  collectionName: 'components_ds_location_tags';
  info: {
    description: 'Location tag with separate emoji and text fields';
    displayName: 'DS Location Tag';
  };
  attributes: {
    emoji: Schema.Attribute.String;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsMapLocation extends Struct.ComponentSchema {
  collectionName: 'components_ds_map_locations';
  info: {
    description: 'A country/region pin on the world map. Pick a countryKey from the dropdown \u2014 coordinates are automatically resolved in the frontend MAP_COORDS table.';
    displayName: 'DS Map Location';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    place: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<'global::place'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsNumberedTip extends Struct.ComponentSchema {
  collectionName: 'components_ds_numbered_tips';
  info: {
    description: 'Numbered step or tip card with a display number, title, and description';
    displayName: 'DS Numbered Tip';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    number: Schema.Attribute.String;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsOsOption extends Struct.ComponentSchema {
  collectionName: 'components_ds_os_options';
  info: {
    description: 'Operating system option card with icon, name, and short description';
    displayName: 'DS OS Option';
  };
  attributes: {
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface DsPartnerLogo extends Struct.ComponentSchema {
  collectionName: 'components_ds_partner_logos';
  info: {
    description: 'A partner or technology logo with optional image and display name.';
    displayName: 'DS Partner Logo';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
  };
}

export interface DsPerfStat extends Struct.ComponentSchema {
  collectionName: 'components_ds_perf_stats';
  info: {
    description: 'Single performance metric (value + label)';
    displayName: 'DS Performance Stat';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsPlanFeature extends Struct.ComponentSchema {
  collectionName: 'components_ds_plan_features';
  info: {
    description: 'Single feature line item inside a pricing plan';
    displayName: 'DS Plan Feature';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsPricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_ds_pricing_plans';
  info: {
    description: 'Dedicated server pricing plan card with features';
    displayName: 'DS Pricing Plan';
  };
  attributes: {
    badge: Schema.Attribute.String;
    ctaLink: Schema.Attribute.String;
    ctaStyle: Schema.Attribute.Enumeration<['outline', 'primary']> &
      Schema.Attribute.DefaultTo<'outline'>;
    ctaText: Schema.Attribute.String & Schema.Attribute.Required;
    currency: Schema.Attribute.String & Schema.Attribute.DefaultTo<'&#8377;'>;
    features: Schema.Attribute.Component<'ds.plan-feature', true>;
    isFeatured: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    period: Schema.Attribute.String & Schema.Attribute.DefaultTo<'/mo'>;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    tagline: Schema.Attribute.Text;
    tier: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsRelatedCard extends Struct.ComponentSchema {
  collectionName: 'components_ds_related_cards';
  info: {
    description: 'Related service card with title, description, and a CTA link';
    displayName: 'DS Related Card';
  };
  attributes: {
    btnLabel: Schema.Attribute.String;
    btnUrl: Schema.Attribute.String;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    tagline: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface DsSeoMeta extends Struct.ComponentSchema {
  collectionName: 'components_ds_seo_metas';
  info: {
    description: 'SEO metadata for the dedicated server page';
    displayName: 'DS SEO Meta';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
  };
}

export interface DsServerRackUnit extends Struct.ComponentSchema {
  collectionName: 'components_ds_server_rack_units';
  info: {
    description: 'Single server rack unit with label, stat, and 3 bar flex values';
    displayName: 'DS Server Rack Unit';
  };
  attributes: {
    bar1: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<3>;
    bar2: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<2>;
    bar3: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<4>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    stat: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsServiceButton extends Struct.ComponentSchema {
  collectionName: 'components_ds_service_buttons';
  info: {
    description: 'Button for the More Services section';
    displayName: 'DS Service Button';
  };
  attributes: {
    style: Schema.Attribute.Enumeration<['outline', 'primary']> &
      Schema.Attribute.DefaultTo<'outline'>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsShieldVisual extends Struct.ComponentSchema {
  collectionName: 'components_ds_shield_visuals';
  info: {
    description: 'Security shield decorative text (headline + subtext)';
    displayName: 'DS Shield Visual';
  };
  attributes: {
    headline: Schema.Attribute.String & Schema.Attribute.Required;
    subtext: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_ds_social_links';
  info: {
    description: 'Social media link with platform name, URL, label, and optional SVG icon';
    displayName: 'DS Social Link';
  };
  attributes: {
    label: Schema.Attribute.String;
    platform: Schema.Attribute.String & Schema.Attribute.Required;
    svg: Schema.Attribute.Text;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DsSslType extends Struct.ComponentSchema {
  collectionName: 'components_ds_ssl_types';
  info: {
    displayName: 'DS SSL Type';
  };
  attributes: {
    ctaLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface DsTestimonialCard extends Struct.ComponentSchema {
  collectionName: 'components_ds_testimonial_cards';
  info: {
    description: 'Client testimonial with name, title, company, quote, and rating';
    displayName: 'DS Testimonial Card';
  };
  attributes: {
    Avatar: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    company: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    rating: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<5>;
    title: Schema.Attribute.String;
  };
}

export interface DsTextCompareRow extends Struct.ComponentSchema {
  collectionName: 'components_ds_text_compare_rows';
  info: {
    description: "One comparison table row: a feature, the ICSDC value and the other providers' value.";
    displayName: 'Text Compare Row';
    icon: 'layout';
  };
  attributes: {
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    icsdc: Schema.Attribute.Text;
    others: Schema.Attribute.Text;
  };
}

export interface DsVpsPlan extends Struct.ComponentSchema {
  collectionName: 'components_ds_vps_plans';
  info: {
    description: 'VPS hosting plan with dedicated resource specs';
    displayName: 'DS VPS Plan';
  };
  attributes: {
    bandwidth: Schema.Attribute.String;
    ctaLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    isPopular: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    priceNote: Schema.Attribute.String;
    ram: Schema.Attribute.String;
    storage: Schema.Attribute.String;
    vcpu: Schema.Attribute.String;
  };
}

export interface DsWhenCard extends Struct.ComponentSchema {
  collectionName: 'components_ds_when_cards';
  info: {
    description: "Numbered card for 'When Do You Need' section";
    displayName: 'DS When Card';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HeroHeroHeading extends Struct.ComponentSchema {
  collectionName: 'components_hero_hero_headings';
  info: {
    displayName: 'Hero Heading';
  };
  attributes: {
    mainHeading: Schema.Attribute.String;
  };
}

export interface HeroHeroParagraph extends Struct.ComponentSchema {
  collectionName: 'components_hero_hero_paragraphs';
  info: {
    displayName: 'Hero Paragraph';
  };
  attributes: {
    Paragraph: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface HeroHeroSubHeading extends Struct.ComponentSchema {
  collectionName: 'components_hero_hero_sub_headings';
  info: {
    displayName: 'Hero Sub Heading';
  };
  attributes: {
    Subheading: Schema.Attribute.String;
  };
}

export interface MenuMainLogo extends Struct.ComponentSchema {
  collectionName: 'components_menu_main_logos';
  info: {
    displayName: 'mainLogo';
    icon: 'landscape';
  };
  attributes: {
    mainLogo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface MenuMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_menu_menu_items';
  info: {
    displayName: 'MenuItem';
  };
  attributes: {
    icon: Schema.Attribute.String;
    subtext: Schema.Attribute.String;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface MenuMenuSection extends Struct.ComponentSchema {
  collectionName: 'components_menu_menu_sections';
  info: {
    displayName: 'MenuSection';
  };
  attributes: {
    icon: Schema.Attribute.String;
    items: Schema.Attribute.Component<'menu.menu-item', true>;
    lebel: Schema.Attribute.String;
  };
}

export interface MenuNavMenu extends Struct.ComponentSchema {
  collectionName: 'components_menu_nav_menus';
  info: {
    displayName: 'NavMenu';
  };
  attributes: {
    cols: Schema.Attribute.Integer;
    desc: Schema.Attribute.String;
    directLink: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    isHighlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    items: Schema.Attribute.Component<'menu.menu-item', true>;
    lebel: Schema.Attribute.String;
    sections: Schema.Attribute.Component<'menu.menu-section', true>;
  };
}

export interface PricingFeatureRow extends Struct.ComponentSchema {
  collectionName: 'components_pricing_feature_rows';
  info: {
    description: 'A comparison row \u2014 feature label + one value per plan (p1\u2013p5)';
    displayName: 'Feature Row';
  };
  attributes: {
    feature: Schema.Attribute.String;
    isHighlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    p1: Schema.Attribute.String;
    p2: Schema.Attribute.String;
    p3: Schema.Attribute.String;
    p4: Schema.Attribute.String;
    p5: Schema.Attribute.String;
  };
}

export interface PricingHeroBadge extends Struct.ComponentSchema {
  collectionName: 'components_pricing_hero_badges';
  info: {
    description: "A small badge shown in the pricing hero (e.g. '\u2714 No hidden fees')";
    displayName: 'Pricing Hero Badge';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_pricing_plans';
  info: {
    description: 'A single pricing plan. Add cpu/ram/storage/bandwidth/gpu for spec-row table layout; leave blank for comparison table layout.';
    displayName: 'Plan';
  };
  attributes: {
    annualPrice: Schema.Attribute.String;
    bandwidth: Schema.Attribute.String;
    c1: Schema.Attribute.String;
    c2: Schema.Attribute.String;
    c3: Schema.Attribute.String;
    c4: Schema.Attribute.String;
    cpu: Schema.Attribute.String;
    ctaLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    gpu: Schema.Attribute.String;
    isPopular: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    monthlyPrice: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    ram: Schema.Attribute.String;
    storage: Schema.Attribute.String;
  };
}

export interface PricingPriceTable extends Struct.ComponentSchema {
  collectionName: 'components_pricing_price_tables';
  info: {
    description: 'Step 1 \u2014 add Columns (label + optional icon). Step 2 \u2014 add Rows (one plan per row). Each row needs one Cell per column, in the same order.';
    displayName: 'Pricing Table';
  };
  attributes: {
    c1Label: Schema.Attribute.String;
    c2Label: Schema.Attribute.String;
    c3Label: Schema.Attribute.String;
    c4Label: Schema.Attribute.String;
    caption: Schema.Attribute.Text;
    columns: Schema.Attribute.Component<'pricing.table-column', true>;
    noteText: Schema.Attribute.Text;
    noteType: Schema.Attribute.Enumeration<['info', 'warning']> &
      Schema.Attribute.DefaultTo<'info'>;
    priceLabel: Schema.Attribute.String;
    rows: Schema.Attribute.Component<'pricing.table-row', true>;
  };
}

export interface PricingPricingSection extends Struct.ComponentSchema {
  collectionName: 'components_pricing_pricing_sections';
  info: {
    description: 'One section on the pricing page \u2014 maps to one sidebar link and one or more tables';
    displayName: 'Pricing Section';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    sectionId: Schema.Attribute.String;
    sectionTag: Schema.Attribute.String;
    showBillingToggle: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    sidebarGroupLabel: Schema.Attribute.String;
    sidebarIcon: Schema.Attribute.String;
    sidebarLinkText: Schema.Attribute.String & Schema.Attribute.Required;
    tables: Schema.Attribute.Component<'pricing.price-table', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingTableCell extends Struct.ComponentSchema {
  collectionName: 'components_pricing_table_cells';
  info: {
    description: 'One cell value. Add cells in the same order as the Columns list at the top of the table.';
    displayName: 'Cell Value';
  };
  attributes: {
    value: Schema.Attribute.String;
  };
}

export interface PricingTableColumn extends Struct.ComponentSchema {
  collectionName: 'components_pricing_table_columns';
  info: {
    description: 'One spec column. Enter a Label (e.g. CPU) and optionally a Font Awesome icon name (e.g. microchip, memory, hard-drive, network-wired, bolt). Leave icon blank to show label only.';
    displayName: 'Column';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PricingTableRow extends Struct.ComponentSchema {
  collectionName: 'components_pricing_table_rows';
  info: {
    description: 'One plan. Fill name, prices, CTA, then add one Cell for each column defined above (same order).';
    displayName: 'Plan Row';
  };
  attributes: {
    annualPrice: Schema.Attribute.String;
    cells: Schema.Attribute.Component<'pricing.table-cell', true>;
    ctaLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    isPopular: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    monthlyPrice: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCloudSolutionsEngineeredSection
  extends Struct.ComponentSchema {
  collectionName: 'components_sections_cloud_solutions_engineered_sections';
  info: {
    displayName: 'Cloud Service';
  };
  attributes: {
    animationDelay: Schema.Attribute.String;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    position: Schema.Attribute.Enumeration<
      [
        'left-top',
        'left-mid',
        'left-bot',
        'right-top',
        'right-mid',
        'right-bot',
        'bottom-left',
        'bottom-right',
      ]
    >;
    svgIcon: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_sections_contact_infos';
  info: {
    description: 'Contact details used in the contact section and FAQ sidebar';
    displayName: 'Contact Info';
    icon: 'phone';
  };
  attributes: {
    assistanceHours: Schema.Attribute.String;
    email: Schema.Attribute.Email;
    phone: Schema.Attribute.String;
  };
}

export interface SectionsFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_cards';
  info: {
    displayName: 'Feature Card';
    icon: 'star';
  };
  attributes: {
    label: Schema.Attribute.String;
    variant: Schema.Attribute.String & Schema.Attribute.DefaultTo<'outline'>;
  };
}

export interface SectionsFooter extends Struct.ComponentSchema {
  collectionName: 'components_sections_footers';
  info: {
    description: 'Full footer content including address, socials and link columns';
    displayName: 'Footer';
    icon: 'grid';
  };
  attributes: {
    address: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    email: Schema.Attribute.Email;
    linkGroups: Schema.Attribute.Component<'shared.footer-link-group', true>;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    phone: Schema.Attribute.String;
    socialLinks: Schema.Attribute.Component<'shared.social-link', true>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    description: 'Hero section fields for the homepage';
    displayName: 'Hero';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    mainHeading: Schema.Attribute.String;
    price: Schema.Attribute.String;
    priceNote: Schema.Attribute.String;
    subHeading: Schema.Attribute.String;
  };
}

export interface SectionsIndustryFeature extends Struct.ComponentSchema {
  collectionName: 'components_sections_industry_features';
  info: {
    description: 'Icon + title + sub mini-feature for an industry panel';
    displayName: 'Industry Feature';
    icon: 'bulletList';
  };
  attributes: {
    icon: Schema.Attribute.String;
    sub: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsIndustrySolution extends Struct.ComponentSchema {
  collectionName: 'components_sections_industry_solutions';
  info: {
    description: 'One industry tab: icon, label, title, desc, features, used-by, CTA';
    displayName: 'Industry Solution';
    icon: 'apps';
  };
  attributes: {
    cta: Schema.Attribute.Component<'ds.cta-link', false>;
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    features: Schema.Attribute.Component<'sections.industry-feature', true>;
    icon: Schema.Attribute.String;
    tabLabel: Schema.Attribute.String;
    title: Schema.Attribute.String;
    usedBy: Schema.Attribute.String;
  };
}

export interface SectionsPromoHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_promo_heroes';
  info: {
    description: 'Sale banner shown in place of the homepage hero while switched on. Theme picks the design (Black Friday or Christmas).';
    displayName: 'Promo Hero';
    icon: 'star';
  };
  attributes: {
    cta: Schema.Attribute.Component<'ds.cta-link', false>;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    finePrint: Schema.Attribute.String;
    headlineBottom: Schema.Attribute.String;
    headlineScript: Schema.Attribute.String;
    headlineTop: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    offerHighlight: Schema.Attribute.String;
    offerNote: Schema.Attribute.String;
    offerText: Schema.Attribute.String;
    tagline: Schema.Attribute.String;
    taglineHighlight: Schema.Attribute.String;
    theme: Schema.Attribute.Enumeration<['black-friday', 'christmas']> &
      Schema.Attribute.DefaultTo<'black-friday'>;
  };
}

export interface SectionsSecurityCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_security_cards';
  info: {
    description: 'Icon + title + description + chip security feature card';
    displayName: 'Security Card';
    icon: 'shield';
  };
  attributes: {
    chip: Schema.Attribute.String;
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsStatChip extends Struct.ComponentSchema {
  collectionName: 'components_sections_stat_chips';
  info: {
    description: 'Icon + number + label stat pill';
    displayName: 'Stat Chip';
    icon: 'chartBubble';
  };
  attributes: {
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String;
    number: Schema.Attribute.String;
  };
}

export interface SectionsTagCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_tag_cards';
  info: {
    description: 'Tag badge + title + description card';
    displayName: 'Tag Card';
    icon: 'bookmark';
  };
  attributes: {
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsTextImage extends Struct.ComponentSchema {
  collectionName: 'components_sections_text_images';
  info: {
    description: 'Reusable two-column text + image section (Less Complexity, Industry Validated)';
    displayName: 'Text + Image';
    icon: 'landscape';
  };
  attributes: {
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    paragraph: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface SectionsWhoWeAre extends Struct.ComponentSchema {
  collectionName: 'components_sections_who_we_ares';
  info: {
    description: 'Who We Are section with feature buttons';
    displayName: 'Who We Are';
    icon: 'user';
  };
  attributes: {
    featureCards: Schema.Attribute.Component<'shared.feature-button', true>;
    heading: Schema.Attribute.String;
    paragraph: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface SectionsWhyCloudSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_why_cloud_sections';
  info: {
    description: 'Why Business Needs Cloud Services section with image and benefit items';
    displayName: 'Why Cloud Section';
    icon: 'cloud';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    items: Schema.Attribute.Component<'sections.why-us-card', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsWhyUsCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_why_us_cards';
  info: {
    displayName: 'WhyUsCard';
  };
  attributes: {
    desc: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SeoSchemaBlock extends Struct.ComponentSchema {
  collectionName: 'components_seo_schema_blocks';
  info: {
    description: "One JSON-LD block injected into a page's <head>. The site already emits Organization + WebSite + WebPage (and BlogPosting on blog posts) automatically \u2014 these are EXTRA blocks on top of that.";
    displayName: 'SEO Schema Block';
  };
  attributes: {
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    jsonLd: Schema.Attribute.JSON & Schema.Attribute.Required;
    note: Schema.Attribute.String;
    schemaType: Schema.Attribute.Enumeration<
      [
        'FAQPage',
        'Service',
        'Product',
        'Review',
        'BreadcrumbList',
        'VideoObject',
        'Custom',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Custom'>;
  };
}

export interface SharedFeatureButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_buttons';
  info: {
    description: 'CTA button used inside Who We Are section';
    displayName: 'Feature Button';
    icon: 'cursor';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    variant: Schema.Attribute.Enumeration<['outline', 'primary']> &
      Schema.Attribute.DefaultTo<'outline'>;
  };
}

export interface SharedFooterLinkGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_link_groups';
  info: {
    description: 'A titled column of links in the footer (Services, Company, Support, Legal)';
    displayName: 'Footer Link Group';
    icon: 'layer';
  };
  attributes: {
    links: Schema.Attribute.Component<'shared.nav-link', true>;
    name: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLocationCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_location_cards';
  info: {
    description: 'Data center location with flag emoji and details';
    displayName: 'Location Card';
    icon: 'pinMap';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    flag: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_links';
  info: {
    description: 'A single label + URL link used inside footer link groups';
    displayName: 'Nav Link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    description: 'Social media link with a Font Awesome icon, display name and URL';
    displayName: 'Social Link';
    icon: 'earth';
  };
  attributes: {
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSolutionCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_solution_cards';
  info: {
    description: 'Product/solution card with icon, description, tagline and CTA';
    displayName: 'Solution Card';
    icon: 'apps';
  };
  attributes: {
    ctaLink: Schema.Attribute.String;
    ctaStyle: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    tagline: Schema.Attribute.String;
  };
}

export interface SharedTechBadge extends Struct.ComponentSchema {
  collectionName: 'components_shared_tech_badges';
  info: {
    description: 'Technology/framework badge with icon and name';
    displayName: 'Tech Badge';
    icon: 'layer';
  };
  attributes: {
    icon: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface SharedTldCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_tld_cards';
  info: {
    description: 'Domain TLD extension with price and badge';
    displayName: 'TLD Card';
    icon: 'earth';
  };
  attributes: {
    badge: Schema.Attribute.String;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    extension: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    originalPrice: Schema.Attribute.String;
    price: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ZmComparisonRow extends Struct.ComponentSchema {
  collectionName: 'components_zm_comparison_rows';
  info: {
    description: 'Zimbra vs M365 comparison table row';
    displayName: 'Comparison Row';
    icon: 'columns';
  };
  attributes: {
    feature: Schema.Attribute.String & Schema.Attribute.Required;
    m365Status: Schema.Attribute.Enumeration<['check', 'cross', 'neutral']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'neutral'>;
    m365Value: Schema.Attribute.String & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    zimbraStatus: Schema.Attribute.Enumeration<['check', 'cross', 'neutral']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'neutral'>;
    zimbraValue: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ZmFeatureBadge extends Struct.ComponentSchema {
  collectionName: 'components_zm_feature_badges';
  info: {
    description: 'Simple text badge for feature lists';
    displayName: 'Feature Badge';
    icon: 'check-circle';
  };
  attributes: {
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ZmMigrationStep extends Struct.ComponentSchema {
  collectionName: 'components_zm_migration_steps';
  info: {
    description: 'Numbered migration step with title and description';
    displayName: 'Migration Step';
    icon: 'arrow-right';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    number: Schema.Attribute.Integer & Schema.Attribute.Required;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blog.author': BlogAuthor;
      'buttons.button': ButtonsButton;
      'buttons.cta-button': ButtonsCtaButton;
      'buttons.whatsapp-widget': ButtonsWhatsappWidget;
      'common.image': CommonImage;
      'ds.check-row': DsCheckRow;
      'ds.checklist-item': DsChecklistItem;
      'ds.cloud-plan': DsCloudPlan;
      'ds.compare-row': DsCompareRow;
      'ds.comparison-row': DsComparisonRow;
      'ds.control-panel': DsControlPanel;
      'ds.cta-band': DsCtaBand;
      'ds.cta-link': DsCtaLink;
      'ds.faq-entry': DsFaqEntry;
      'ds.feature-group': DsFeatureGroup;
      'ds.footer-address': DsFooterAddress;
      'ds.footer-link': DsFooterLink;
      'ds.footer-link-group': DsFooterLinkGroup;
      'ds.footer-section': DsFooterSection;
      'ds.hero-section': DsHeroSection;
      'ds.highlight-card': DsHighlightCard;
      'ds.icon-card': DsIconCard;
      'ds.location-pin': DsLocationPin;
      'ds.location-tag': DsLocationTag;
      'ds.map-location': DsMapLocation;
      'ds.numbered-tip': DsNumberedTip;
      'ds.os-option': DsOsOption;
      'ds.partner-logo': DsPartnerLogo;
      'ds.perf-stat': DsPerfStat;
      'ds.plan-feature': DsPlanFeature;
      'ds.pricing-plan': DsPricingPlan;
      'ds.related-card': DsRelatedCard;
      'ds.seo-meta': DsSeoMeta;
      'ds.server-rack-unit': DsServerRackUnit;
      'ds.service-button': DsServiceButton;
      'ds.shield-visual': DsShieldVisual;
      'ds.social-link': DsSocialLink;
      'ds.ssl-type': DsSslType;
      'ds.testimonial-card': DsTestimonialCard;
      'ds.text-compare-row': DsTextCompareRow;
      'ds.vps-plan': DsVpsPlan;
      'ds.when-card': DsWhenCard;
      'hero.hero-heading': HeroHeroHeading;
      'hero.hero-paragraph': HeroHeroParagraph;
      'hero.hero-sub-heading': HeroHeroSubHeading;
      'menu.main-logo': MenuMainLogo;
      'menu.menu-item': MenuMenuItem;
      'menu.menu-section': MenuMenuSection;
      'menu.nav-menu': MenuNavMenu;
      'pricing.feature-row': PricingFeatureRow;
      'pricing.hero-badge': PricingHeroBadge;
      'pricing.plan': PricingPlan;
      'pricing.price-table': PricingPriceTable;
      'pricing.pricing-section': PricingPricingSection;
      'pricing.table-cell': PricingTableCell;
      'pricing.table-column': PricingTableColumn;
      'pricing.table-row': PricingTableRow;
      'sections.cloud-solutions-engineered-section': SectionsCloudSolutionsEngineeredSection;
      'sections.contact-info': SectionsContactInfo;
      'sections.feature-card': SectionsFeatureCard;
      'sections.footer': SectionsFooter;
      'sections.hero': SectionsHero;
      'sections.industry-feature': SectionsIndustryFeature;
      'sections.industry-solution': SectionsIndustrySolution;
      'sections.promo-hero': SectionsPromoHero;
      'sections.security-card': SectionsSecurityCard;
      'sections.stat-chip': SectionsStatChip;
      'sections.tag-card': SectionsTagCard;
      'sections.text-image': SectionsTextImage;
      'sections.who-we-are': SectionsWhoWeAre;
      'sections.why-cloud-section': SectionsWhyCloudSection;
      'sections.why-us-card': SectionsWhyUsCard;
      'seo.schema-block': SeoSchemaBlock;
      'shared.feature-button': SharedFeatureButton;
      'shared.footer-link-group': SharedFooterLinkGroup;
      'shared.location-card': SharedLocationCard;
      'shared.nav-link': SharedNavLink;
      'shared.social-link': SharedSocialLink;
      'shared.solution-card': SharedSolutionCard;
      'shared.tech-badge': SharedTechBadge;
      'shared.tld-card': SharedTldCard;
      'zm.comparison-row': ZmComparisonRow;
      'zm.feature-badge': ZmFeatureBadge;
      'zm.migration-step': ZmMigrationStep;
    }
  }
}
