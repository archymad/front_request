🎯 Interface page créateur - Flow détaillé
URL personnalisée

Format: www.request.cx/username
Username unique, modifiable avec restriction temporelle

Structure page profil
🎨 Groupe 1 (Header fixe)

Avatar (photo profil)
Nom d'affichage (unique, différent du username)
Bio courte

⚡ Groupe 2 (Boutons d'action expansifs)

3 boutons: Photo 📷 | Vidéo 🎥 | Audio 🎵
Affichage initial: Icône + prix unitaire minimum

🔄 Flow d'interaction (5 phases)
Phase 1 - Affichage initial
[📷 Photo - 5€/photo] [🎥 Vidéo - 3€/15s] [🎵 Audio - 2€/15s]
Phase 2 - Expansion au clic

Bouton sélectionné s'étend, autres se réduisent
Affichage: 3 templates personnalisés + 1 "Custom Request"
Custom Request désactivable si ≥1 template existe

Phase 3 - Formulaire commande

Pseudo fan
Description (pré-remplie si template)
Nombre d'unités (pré-défini si template)
Prix total = unités × prix unitaire (fan peut augmenter, pas diminuer)
Bouton "Send Request" (activé si formulaire complet)

Phase 4 - Finalisation

Email fan (notifications + livraison)
Info escrow (autorisation carte, débit si acceptation, gratuit si refus/expiration)
Bouton "Continuer"

Phase 5 - Paiement Stripe

Autorisation paiement uniquement

📊 Paramètres de contenu
TypeUnitéMinimumMaximumPrixPhoto1 photo120Défini créateurVidéo15 secondes15s15minDéfini créateurAudio15 secondes15s15minDéfini créateur
⏰ Temporalité système

5 jours : Délai acceptation/refus créateur
12 heures : Délai livraison après acceptation
Expiration : Prolongation 1-5 jours ou annulation gratuite

🎯 Points clés UX

Progressive disclosure : Interface s'étend progressivement
Templates pré-configurés : Accélère les commandes récurrentes
Pricing flexible : Fan peut surpayer, pas sous-payer
Escrow transparent : Information claire sur le système de paiement