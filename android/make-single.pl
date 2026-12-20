#!/usr/bin/env perl
# index.html + style.css + app.js -> tek-dosya.html (CSS/JS gömülü, harici dosya yok)
# Kullanım: perl make-single.pl <proje-klasörü>
use strict;
use warnings;

my $dir = shift or die "Kullanım: perl make-single.pl <proje-klasörü>\n";

sub oku {
    my ($yol) = @_;
    open my $fh, '<:raw', $yol or die "Açılamadı: $yol: $!\n";
    local $/;
    my $icerik = <$fh>;
    close $fh;
    return defined $icerik ? $icerik : '';
}

my $html = oku("$dir/index.html");
my $css  = oku("$dir/style.css");
my $js   = oku("$dir/app.js");

my $style = "<style>\n" . $css . "\n</style>\n";
$html =~ s/[ \t]*<link rel="stylesheet" href="style\.css">\r?\n?/$style/
    or die "Gömme başarısız: style.css bağlantısı bulunamadı.\n";

my $script = "<script>\n" . $js . "\n</script>";
$html =~ s/[ \t]*<script src="app\.js"><\/script>/$script/
    or die "Gömme başarısız: app.js bağlantısı bulunamadı.\n";

if ($html =~ /href="style\.css"/ || $html =~ /src="app\.js"/) {
    die "Gömme başarısız: harici referans kaldı.\n";
}

open my $out, '>:raw', "$dir/tek-dosya.html" or die "Yazılamadı: $dir/tek-dosya.html: $!\n";
print $out $html;
close $out;
printf "tek-dosya.html yazıldı: %d bayt\n", length($html);
