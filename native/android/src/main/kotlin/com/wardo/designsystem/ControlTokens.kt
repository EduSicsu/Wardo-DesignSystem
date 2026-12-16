// Generated from tokens/dtcg by npm run tokens. Do not edit by hand.
package com.wardo.designsystem

import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

enum class WardoSharedControlSize { M, XS, S, L, XL, XXL, XXXL, XXXXL;
    companion object {
        @Deprecated("Figma renamed Chonky to 3XL", ReplaceWith("XXXL")) val Chonky = XXXL
        @Deprecated("Figma renamed Hero to 4XL", ReplaceWith("XXXXL")) val Hero = XXXXL
    }
}

data class WardoSharedControlMetrics(
    val minHeight: Dp,
    val contentSpacing: Dp,
    val labelFontSize: TextUnit,
    val labelLineHeight: TextUnit,
)

fun wardoControlMetrics(size: WardoSharedControlSize = WardoSharedControlSize.M): WardoSharedControlMetrics = when (size) {
    WardoSharedControlSize.M -> WardoSharedControlMetrics(48.dp, 8.dp, 16.sp, 19.2.sp)
    WardoSharedControlSize.XS -> WardoSharedControlMetrics(32.dp, 4.dp, 12.sp, 14.4.sp)
    WardoSharedControlSize.S -> WardoSharedControlMetrics(40.dp, 4.dp, 14.sp, 16.8.sp)
    WardoSharedControlSize.L -> WardoSharedControlMetrics(64.dp, 8.dp, 20.sp, 24.sp)
    WardoSharedControlSize.XL -> WardoSharedControlMetrics(72.dp, 12.dp, 24.sp, 28.8.sp)
    WardoSharedControlSize.XXL -> WardoSharedControlMetrics(88.dp, 12.dp, 32.sp, 38.4.sp)
    WardoSharedControlSize.XXXL -> WardoSharedControlMetrics(100.dp, 16.dp, 36.sp, 43.2.sp)
    WardoSharedControlSize.XXXXL -> WardoSharedControlMetrics(116.dp, 16.dp, 40.sp, 48.sp)
}

enum class WardoSharedControlContent { Labelled, Icon }

data class WardoSharedControlPadding(val horizontal: Dp, val vertical: Dp)

fun wardoControlPadding(content: WardoSharedControlContent): WardoSharedControlPadding = when (content) {
    WardoSharedControlContent.Labelled -> WardoSharedControlPadding(24.dp, 12.dp)
    WardoSharedControlContent.Icon -> WardoSharedControlPadding(0.dp, 0.dp)
}

enum class WardoSharedControlCondition { Normal, Serious, Chonky }

fun wardoControlRadius(condition: WardoSharedControlCondition): Dp = when (condition) {
    WardoSharedControlCondition.Normal -> 8.dp
    WardoSharedControlCondition.Serious -> 4.dp
    WardoSharedControlCondition.Chonky -> 256.dp
}
